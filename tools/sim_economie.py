"""Simulateur d'économie de Convivium (modèle simplifié d'un dîner).

Version 3 : déplacement + action par tour (fenêtres de base 7,5), effets des plats et améliorations divisés par 2, dette plafonnée à 1 après une accusation.
Version 2 : pâleur dès la 1re gorgée, 1 aveuglement global par service,
méfiance contagieuse, siège vide, quotas 4..9, dette max 2.

Le dîner n'est pas simulé regard par regard : on modélise le nombre de
« fenêtres sûres » (morsures sans témoin) qu'un joueur trouve, augmenté par
les plats et améliorations, et le risque des morsures prises hors fenêtre.
"""
import random, statistics, sys, json

CFG = {
    "quota": [4, 5, 5, 6, 6, 7, 7, 8, 8, 9],
    "excess_cap": 4, "bonus_quota": 2, "bonus_discretion": 2, "bonus_impose": 1, "malus_faint": 1,
    "gazette_price": 6, "gazette_step": 2, "rumor_max": 10, "debt_max": 2, "accuse_debt_cap": 1, "shop_weight": 0.5, "greed_safe_only": True,
    "base_windows": 7.5, "windows_sd": 2.0,
    "p_witness": 0.30, "p_instant": 0.35, "p_pallor": 0.25,
    "global_cap": 4.0, "p_pallor1": 0.04, "p_contagion": 0.3, "p_absence": 0.25, "guests": 8, "excess_bonus_from": 0,
}
# service, prix, fenêtres moyennes apportées, effet spécial
DISHES = {
    "champagne": ("E", 2, 0.5, None), "huitres": ("E", 3, 2.0, None), "veloute": ("E", 3, 0.5, "veloute"),
    "caviar": ("P", 2, 1.0, None), "canard": ("P", 2, 1.0, None), "gibier": ("P", 2, 1.0, None),
    "fromages": ("D", 1, 1.0, "risky"), "piece_montee": ("D", 3, 2.0, None), "baba": ("D", 2, 0.5, None),
    "trou_normand": ("G", 4, 0.5, "calm"), "pavot": ("G", 4, 1.5, None), "cigares": ("G", 3, 1.0, None),
}
UPGRADES = {
    "lustre": (7, 2.0, None), "majordome": (9, 1.0, None), "poudre": (5, 0.0, "poudre"),
    "gramophone": (6, 1.5, None), "grand_cru": (5, 0.7, None), "plan_de_table": (4, 0.5, None),
    "cave": (8, 2.0, "cave"), "paravent": (6, 1.0, None), "cape": (7, 0.7, None),
    "sels": (4, 0.0, "sels"), "voile": (4, 0.0, None), "reserve": (3, 0.5, None),
}

def dinner(rng, st, n, skill, greed, cfg):
    quota = cfg["quota"][n] + st["debt"]
    # menu : un plat par service, pris dans l'inventaire
    used, specials, w = [], set(), 0.0
    for svc in "EPDG":
        cands = [d for d in st["inv"] if DISHES[d][0] == svc]
        if cands:
            d = max(cands, key=lambda x: DISHES[x][2]); st["inv"].remove(d); used.append(d)
            w += DISHES[d][2] * cfg["shop_weight"]
            if DISHES[d][3]: specials.add(DISHES[d][3])
    w = min(w, cfg["global_cap"])          # 1 aveuglement global par service max
    for u in st["upg"]:
        w += cfg["shop_weight"] * UPGRADES[u][1] * (0.5 if u in ("majordome", "gramophone") else 1.0)
        if UPGRADES[u][2]: specials.add(UPGRADES[u][2])
    base = cfg["base_windows"] * skill * (0.75 if n == 0 else 1.0)
    safe = max(0, round(rng.gauss(base, cfg["windows_sd"]) + w))
    safe = min(safe, 14)
    target = quota + greed
    bites = min(target, safe)
    risky = 0
    if bites < quota:          # il faut atteindre le quota : on prend des risques
        risky = quota - bites
    elif greed >= 3 and target > bites and not cfg.get("greed_safe_only"):
        risky = min(2, target - bites)
    if "risky" in specials: risky += rng.random() < 0.5
    mef, accused = 0, False
    p_w = cfg["p_witness"] / skill
    for _ in range(risky):
        if rng.random() < p_w:
            if rng.random() < cfg["p_instant"]:
                accused = True; break
            mef += 1
        bites += 1
    if accused:
        bites = bites  # le dîner s'arrête là
    extra = max(0, bites - cfg["guests"])
    pp = cfg["p_pallor"] * (0.8 if "veloute" in specials else 1.0)
    mef += sum(rng.random() < pp for _ in range(extra))
    mef += sum(rng.random() < cfg["p_pallor1"] for _ in range(min(bites, cfg["guests"])))  # pâleur légère dès 1 gorgée
    mef += sum(rng.random() < cfg["p_contagion"] for _ in range(mef))  # méfiance contagieuse
    if rng.random() < cfg["p_absence"]: mef += 1                         # siège vide
    if "cave" in specials: mef += rng.random() < 0.5
    if "poudre" in specials: mef = max(0, mef - 1)
    if "calm" in specials: mef = sum(rng.random() < 0.5 for _ in range(mef))
    faint = rng.random() < min(0.6, max(0.0, (bites - 14) * 0.08))
    rumor = mef + (1 if "sels" in specials else 2) * faint + 4 * accused
    gain = 0
    if not accused:
        gain += min(cfg["excess_cap"], max(0, bites - quota))
        if bites >= quota: gain += cfg["bonus_quota"]
        if mef == 0: gain += cfg["bonus_discretion"]
        gain += cfg["bonus_impose"]
        gain -= cfg["malus_faint"] * faint
    gain = max(0, gain)
    shortfall = max(0, quota - bites)
    if accused: shortfall = min(cfg["accuse_debt_cap"], shortfall)   # dette plafonnée après accusation
    return gain, rumor, shortfall, accused, used

def shop(rng, st, n, policy, cfg):
    offers = rng.sample(list(DISHES), 3)
    pool = [u for u in UPGRADES if u not in st["upg"]]
    upg_off = rng.sample(pool, min(3, len(pool))) if n >= 2 else []
    floor = 6 if policy == "reserve" else 0
    while True:
        gp = cfg["gazette_price"] + cfg["gazette_step"] * st["gaz"]
        opts = []
        for d in offers:
            if DISHES[d][1] <= st["f"] - floor and len(st["inv"]) < 6: opts.append(("d", d, DISHES[d][1]))
        for u in upg_off:
            if UPGRADES[u][0] <= st["f"] - floor: opts.append(("u", u, UPGRADES[u][0]))
        if st["rumor"] > 0 and gp <= st["f"] - floor: opts.append(("g", None, gp))
        if not opts: break
        if policy == "random" and rng.random() > 0.7: break
        if policy == "smart":
            if st["rumor"] >= 6 and any(o[0] == "g" for o in opts):
                o = next(o for o in opts if o[0] == "g")
            else:
                ups = [o for o in opts if o[0] == "u" and UPGRADES[o[1]][1] > 0]
                if ups and n <= 7: o = max(ups, key=lambda o: UPGRADES[o[1]][1] / o[2])
                else:
                    ds = [o for o in opts if o[0] == "d"]
                    if not ds or st["f"] < 4: break
                    o = max(ds, key=lambda o: DISHES[o[1]][2] / o[2])
        else:
            o = rng.choice(opts)
        kind, item, price = o
        st["f"] -= price; st["spent"][kind] += price
        if kind == "d": st["inv"].append(item); offers.remove(item)
        elif kind == "u": st["upg"].append(item); upg_off.remove(item)
        else: st["rumor"] = max(0, st["rumor"] - 2); st["gaz"] += 1

def season(rng, skill, greed, policy, cfg):
    st = {"f": 0, "debt": 0, "rumor": 0, "inv": [], "upg": [], "gaz": 0,
          "spent": {"d": 0, "u": 0, "g": 0}, "income": 0, "early": 0, "late": 0}
    for n in range(10):
        gain, rumor, short, acc, _ = dinner(rng, st, n, skill, greed, cfg)
        st["f"] += gain; st["income"] += gain
        if n <= 2: st["early"] += gain
        else: st["late"] += gain
        st["rumor"] += rumor
        cover = min(short, st["f"]) if policy != "never_cover" else 0
        st["f"] -= cover; st["debt"] = short - cover
        if st["rumor"] >= cfg["rumor_max"]: return st, "torches", n
        if st["debt"] > cfg["debt_max"]: return st, "frenesie", n
        if n < 9 and policy != "none": shop(rng, st, n, policy, cfg)
    return st, "survie", 10

def run(cfg, N=2000, seed=1, combos=None, quiet=False):
    rng = random.Random(seed)
    combos = combos or [(s, g, p) for s in (0.8, 1.0, 1.2) for g in (1, 3) for p in ("random", "spend_all", "reserve", "smart", "none")]
    res = {}
    for skill, greed, pol in combos:
        inc, ups, wins, spent, early, late, ends = [], [], 0, {"d": 0, "u": 0, "g": 0}, [], [], {}
        for _ in range(N):
            st, end, n = season(rng, skill, greed, pol, cfg)
            ends[end] = ends.get(end, 0) + 1
            if end == "survie":
                wins += 1; inc.append(st["income"]); early.append(st["early"]); late.append(st["late"])
            ups.append(len(st["upg"]))
            for k in spent: spent[k] += st["spent"][k]
        tot = sum(spent.values()) or 1
        corr = statistics.correlation(early, late) if len(early) > 10 else 0
        res[(skill, greed, pol)] = dict(
            win=wins / N, inc_mean=statistics.mean(inc) if inc else 0, inc_max=max(inc) if inc else 0,
            inc_p90=sorted(inc)[int(len(inc) * 0.9)] if inc else 0,
            ups=statistics.mean(ups), split={k: round(v / tot * 100) for k, v in spent.items()},
            corr=corr, torches=ends.get("torches", 0) / N, frenesie=ends.get("frenesie", 0) / N)
    if not quiet:
        print("Profils : skill 0.8 faible / 1.0 moyen / 1.2 fort ; greed 1 prudent / 3 gourmand")
        print(f"{'skill':>5} {'greed':>5} {'policy':>10} | win  tor  fre | income moy p90 max | upg | dishes/upg/gaz % | snowball r")
        for k, r in res.items():
            print(f"{k[0]:>5} {k[1]:>5} {k[2]:>10} | {r['win']:.2f} {r['torches']:.2f} {r['frenesie']:.2f} | "
                  f"{r['inc_mean']:5.1f} {r['inc_p90']:3d} {r['inc_max']:3d} | {r['ups']:.1f} | "
                  f"{r['split']['d']:3d}/{r['split']['u']:3d}/{r['split']['g']:3d} | {r['corr']:+.2f}")
    return res

if __name__ == "__main__":
    run(CFG)
