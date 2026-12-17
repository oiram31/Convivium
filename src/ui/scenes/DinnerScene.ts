// Prototype jouable en formes grises (B15, étape 2). Ne fait que lire l'état et envoyer des actions.
import Phaser from 'phaser';
import { accusationThreshold, validate } from '../../core/actions';
import {
  createPrototypeDinner, paleLevel, playTurn, predictTurnAfter, PROTOTYPE_OPTIONS, turnRisk, type TurnReport,
} from '../../core/dinner';
import { guestAt, predict, type GazeInfo, type Preview, type Rule } from '../../core/gaze';
import { H0, HOST_POINTS, HOST_POSITIONS, isLeft, moveHost, SEATS, seatBehind, type Point } from '../../core/table';
import type { Action, DinnerState, GazeTarget, Topic } from '../../core/types';

// Mise en page (référence 390 × 844, B1, B13).
const U = 80, UY = 85, OX = 195, OY = 135;
const px = (p: Point) => ({ x: OX + (p.x - 1) * U, y: OY + p.y * UY });
const HEAD = 24;
const RES = Math.min(3, window.devicePixelRatio || 1);

const C = {
  ivory: 0xe8dcc0, red: 0xb03030, yellow: 0xc9a227, green: 0x3fa34d, orange: 0xe08a2c, gold: 0xd4af37,
  table: 0x2e2e2e, bouquet: 0x555555, host: 0x7a1020, button: 0x3a3a3a, disabled: 0x262626,
};
const TOPIC_LABEL: Record<Topic, string> = {
  opera: 'Opéra', chasse: 'Chasse', politique: 'Politique', ragots: 'Ragots',
  voyages: 'Voyages', sciences: 'Sciences', art: 'Art', affaires: 'Affaires',
};
/** Icône de raison au bout de la flèche (B13). */
const RULE_ICON: Record<Rule, string> = {
  1: 'z', 2: '♥', 3: '★', 4: '★', 5: '💬', 6: '👁', 7: '👁', 8: '🗣', 9: '🍽', 10: '🎲',
};
const RULE_TEXT: Record<Rule, string> = {
  1: 'yeux fermés', 2: 'sous le charme', 3: 'incident', 4: 'regarde l’évanoui', 5: 'sujet',
  6: 'jaloux', 7: 'curieux', 8: 'voisin bavard', 9: 'gourmand', 10: 'hasard',
};

export class DinnerScene extends Phaser.Scene {
  private s!: DinnerState;
  private report?: TurnReport;
  private move = 0;
  private action: Action | null = null;
  private showTopics = false;
  private selected: number | null = null;
  private showAll = false;
  private showHelp = true;
  private message = '';
  private stats = { start: 0, decisions: 0, risky: 0 };
  private layer!: Phaser.GameObjects.Container;
  private dirty = true;

  constructor() { super('Dinner'); }

  create(): void {
    this.layer = this.add.container();
    this.newDinner();
  }

  // Rendu différé : on ne détruit jamais un objet pendant son propre événement.
  override update(): void {
    if (!this.dirty) return;
    this.dirty = false;
    this.render();
  }

  private newDinner(): void {
    this.s = createPrototypeDinner(Date.now() % 1_000_000, PROTOTYPE_OPTIONS);
    this.report = undefined;
    this.stats = { start: Date.now(), decisions: 0, risky: 0 };
    this.resetChoice();
    this.message = '';
  }

  private resetChoice(): void {
    this.move = 0;
    this.action = null;
    this.showTopics = false;
    this.dirty = true;
  }

  private get maxMove() { return this.s.hostGrise > 0 ? 1 : 2; }
  /** Écart signé le plus court sur l'anneau de 10 positions. */
  private offsetTo(p: number) { return ((p - this.s.hostPos + 15) % 10) - 5; }
  private get chosenAction(): Action { return this.action ?? { type: 'attendre' }; }

  // --- Commandes du joueur ---

  private tapPosition(p: number): void {
    const d = this.offsetTo(p);
    if (Math.abs(d) > this.maxMove) { this.message = `Trop loin : ${this.maxMove} position(s) au plus.`; this.dirty = true; return; }
    this.move = d;
    if (this.action && validate(this.s, this.move, this.action)) this.action = null;
    this.message = '';
    this.dirty = true;
  }

  private choose(action: Action): void {
    let err = validate(this.s, this.move, action);
    if (err && action.type === 'mordre' && /confirmation/.test(err)) {
      action = { type: 'mordre', confirmDeath: true }; // double confirmation rouge (B7)
      err = null;
      this.message = '⚠ Cette morsure TUERAIT l’invité : la saison serait perdue.';
    } else this.message = err ?? '';
    if (!err) this.action = action;
    this.showTopics = false;
    this.dirty = true;
  }

  private confirm(): void {
    if (!this.action) { this.message = 'Choisissez d’abord une action.'; this.dirty = true; return; }
    this.stats.decisions++;
    if (turnRisk(this.s, this.move, this.action)) this.stats.risky++;
    const { state, report } = playTurn(this.s, this.move, this.action);
    this.s = state;
    this.report = report;
    this.message = report.witnesses.length
      ? `Vu par : ${report.witnesses.map((w) => guestAt(state, w)!.firstName).join(', ')}`
      : this.action.type === 'mordre' ? 'Personne n’a rien vu.' : '';
    this.resetChoice();
  }

  // --- Rendu ---

  private render(): void {
    this.layer.removeAll(true);
    const s = this.s;
    const live = s.outcome === 'en_cours';
    // Dîner fini : plus rien à prévoir, on affiche la table telle quelle.
    const preview: Preview = live
      ? predict(s, this.move, this.chosenAction)
      : { state: s, gazes: [], witnesses: [], heat: HOST_POSITIONS.map(() => ({ sure: 0, unsure: 0 })) };
    const after = live ? predictTurnAfter(s, this.move, this.chosenAction) : null;
    const g = this.add.graphics();
    this.layer.add(g);

    this.drawTopBar();
    this.drawTable(g);
    const heats = live ? this.computeHeats(preview) : preview.heat;
    const hint = live ? this.hint(heats) : null;
    this.drawHeat(g, heats, hint?.suggest ?? null);
    this.drawLinks(g);
    this.drawArrows(g, preview, after);
    this.drawGuests(preview);
    this.drawActionBar();
    if (hint && !this.showTopics) this.text(195, 605, hint.text, 14, '#f0d27a').setWordWrapWidth(370);
    this.drawInfo();
    if (!live) this.drawEnd();
    if (this.showHelp) this.drawHelp();
  }

  private text(x: number, y: number, str: string, size = 14, color = '#e8dcc0', origin = 0.5) {
    const t = this.add.text(x, y, str, { fontFamily: 'Georgia, serif', fontSize: `${size}px`, color, resolution: RES, align: 'center' });
    t.setOrigin(origin, 0.5);
    this.layer.add(t);
    return t;
  }

  private button(x: number, y: number, w: number, h: number, label: string, enabled: boolean, onTap: () => void, fill = C.button) {
    const r = this.add.rectangle(x, y, w, h, enabled ? fill : C.disabled).setStrokeStyle(1, 0x555555);
    this.layer.add(r);
    this.text(x, y, label, 13, enabled ? '#e8dcc0' : '#666666');
    if (enabled) r.setInteractive({ useHandCursor: true }).on('pointerdown', onTap);
    return r;
  }

  private drawTopBar(): void {
    const s = this.s;
    this.text(14, 22, `Service ${Math.min(s.service + 1, s.services)}/${s.services} · Tour ${Math.min(s.tick + 1, s.services * s.turnsPerService)}/${s.services * s.turnsPerService}`, 15, '#e8dcc0', 0);
    const soifColor = s.soif.bu >= s.soif.quota ? '#7fd38b' : '#e8dcc0';
    this.text(14, 50, `Soif ${s.soif.bu}/${s.soif.quota}`, 15, soifColor, 0);
    this.text(110, 50, `Debout ${s.deboutTours}`, 13, '#999999', 0);
    this.text(14, 80, `Vin —   Incidents —   Graine ${s.seed}`, 11, '#777777', 0);
    this.button(325, 40, 110, 52, this.showAll ? 'Masquer' : 'Tous les\nregards', true, () => { this.showAll = !this.showAll; this.dirty = true; });
    this.button(232, 40, 52, 52, '?', true, () => { this.showHelp = true; this.dirty = true; });
  }

  /** Écran « Comment jouer », affiché au lancement et par le bouton « ? ». */
  private drawHelp(): void {
    const bg = this.add.rectangle(195, 422, 390, 844, 0x0d0608, 0.94).setInteractive();
    this.layer.add(bg);
    this.text(195, 70, 'Comment jouer', 26);
    this.text(195, 380, [
      'Vous êtes le comte, un vampire.',
      'Buvez 4 gorgées de sang en 10 tours,',
      'sans que personne ne vous voie mordre.',
      '',
      'Les carrés autour de la table : les endroits',
      'où vous pouvez vous tenir. Le chiffre dit',
      'combien d’invités regarderont cet endroit.',
      '0 = personne · 1 ou 2 = on vous verra',
      '« 1? » hachuré = peut-être (hasard)',
      '',
      'Un tour en 3 gestes :',
      '1. Touchez un carré derrière un invité',
      '2. Touchez « Mordre »',
      '3. Touchez « Confirmer »',
      '',
      'Pas de case à 0 ? Lancez un « Sujet » :',
      'les passionnés se regardent entre eux.',
      '',
      'Vu en train de mordre : l’invité se méfie',
      '(points au-dessus de sa tête). À 5 points,',
      'il vous accuse : perdu.',
      '',
      'La phrase dorée en bas vous guide.',
    ].join('\n'), 15);
    this.button(195, 740, 180, 56, 'Compris', true, () => { this.showHelp = false; this.dirty = true; }, 0x2f5a35);
  }

  private drawTable(g: Phaser.GameObjects.Graphics): void {
    const a = px({ x: 0, y: 0.5 }), b = px({ x: 2, y: 4.5 });
    g.fillStyle(C.table).fillRoundedRect(a.x, a.y, b.x - a.x, b.y - a.y, 10);
    const c = px({ x: 0.6, y: 2.3 }), d = px({ x: 1.4, y: 2.7 });
    g.fillStyle(C.bouquet).fillRect(c.x, c.y, d.x - c.x, d.y - c.y);
  }

  private reachable(p: number) { return Math.abs(this.offsetTo(p)) <= this.maxMove && this.s.outcome === 'en_cours'; }

  /** Carte de chaleur : yeux sur chaque position si l'hôte y va (B13). */
  private computeHeats(preview: Preview): { sure: number; unsure: number }[] {
    return HOST_POSITIONS.map((_, p) => {
      const d = this.offsetTo(p);
      if (!this.reachable(p) || d === this.move) return preview.heat[p]!;
      const a = this.action && !validate(this.s, d, this.action) ? this.action : { type: 'attendre' as const };
      return predict(this.s, d, a).heat[p]!;
    });
  }

  /** Phrase d'aide selon la situation, et case conseillée (aide du prototype). */
  private hint(heats: { sure: number; unsure: number }[]): { text: string; suggest: number | null } {
    const s = this.s;
    if (this.action) return { text: 'Touchez « Confirmer » pour jouer le tour, ou « Annuler » pour changer.', suggest: null };
    const dest = moveHost(s.hostPos, this.move);
    const victim = validate(s, this.move, { type: 'mordre' }) ? null : seatBehind(dest);
    if (victim !== null) {
      const h = heats[dest]!;
      const name = guestAt(s, victim)!.firstName;
      if (h.sure + h.unsure === 0) return { text: `Personne ne regardera ici. Touchez « Mordre » pour boire une gorgée de ${name}.`, suggest: null };
      const eyes = h.sure ? `${h.sure} invité(s) vous verront` : `${h.unsure} invité(s) vous verront peut-être`;
      return { text: `Attention : ${eyes} ici. Changez de case, ou lancez un « Sujet » pour détourner les regards.`, suggest: null };
    }
    if (this.move !== 0) return { text: 'Ici, personne à mordre. Choisissez une action, puis « Confirmer ».', suggest: null };
    if (s.soif.bu >= s.soif.quota) {
      return { text: 'Soif comblée ! Revenez vous asseoir en H0 et feignez de manger jusqu’à la fin.', suggest: null };
    }
    const safe = HOST_POSITIONS.map((_, p) => p)
      .filter((p) => this.reachable(p) && heats[p]!.sure + heats[p]!.unsure === 0 && !validate(s, this.offsetTo(p), { type: 'mordre' }))
      .sort((a, b) => Math.abs(this.offsetTo(a)) - Math.abs(this.offsetTo(b)));
    const p = safe[0];
    if (p !== undefined) {
      return { text: `Touchez la case dorée ${HOST_POSITIONS[p]} : personne ne la regarde, et ${guestAt(s, seatBehind(p)!)!.firstName} est juste devant.`, suggest: p };
    }
    if (s.topicsUsed.length < s.topicsAvailable.length) {
      return { text: 'Aucune case sûre à portée. Lancez un « Sujet » : les passionnés se tourneront les uns vers les autres.', suggest: null };
    }
    return { text: 'Aucune case sûre. Déplacez-vous vers une case à 0, ou attendez un meilleur moment.', suggest: null };
  }

  private drawHeat(g: Phaser.GameObjects.Graphics, heats: { sure: number; unsure: number }[], suggest: number | null): void {
    const s = this.s;
    HOST_POSITIONS.forEach((name, p) => {
      const reachable = this.reachable(p);
      const heat = heats[p]!;
      const { x, y } = px(HOST_POINTS[p]!);
      const color = heat.sure >= 2 ? C.red : heat.sure === 1 || heat.unsure > 0 ? C.yellow : 0x3a3a3a;
      g.fillStyle(color, reachable ? 0.9 : 0.35).fillRoundedRect(x - 24, y - 24, 48, 48, 6);
      if (heat.unsure > 0) {
        g.lineStyle(2, 0x000000, 0.35);
        for (const k of [-15, -5, 5, 15]) g.lineBetween(x + k - 7, y + 20, x + k + 7, y - 20);
      }
      const isDest = moveHost(s.hostPos, this.move) === p;
      g.lineStyle(isDest ? 3 : 1, isDest ? 0xffffff : 0x777777, reachable ? 1 : 0.4).strokeRoundedRect(x - 24, y - 24, 48, 48, 6);
      const label = heat.sure > 0 ? (heat.unsure ? `${heat.sure}+${heat.unsure}?` : `${heat.sure}`) : heat.unsure ? `${heat.unsure}?` : '0';
      this.text(x, y + 14, label, 13, '#ffffff');
      this.text(x, y - 14, name, 10, '#dddddd');
      if (p === suggest) {
        const halo = this.add.rectangle(x, y, 56, 56).setStrokeStyle(4, C.gold);
        this.layer.add(halo);
        this.tweens.add({ targets: halo, alpha: 0.25, duration: 500, yoyo: true, repeat: -1 });
      }
      if (p === s.hostPos) g.fillStyle(C.host).fillCircle(x, y, 9);
      else if (isDest) g.lineStyle(3, C.host).strokeCircle(x, y, 9);
      const zone = this.add.zone(x, y, 48, 48).setInteractive({ useHandCursor: true }).on('pointerdown', () => this.tapPosition(p));
      this.layer.add(zone);
    });
  }

  private drawLinks(g: Phaser.GameObjects.Graphics): void {
    const { couple, friends, rivals } = this.s.links;
    const line = (pair: [number, number] | undefined, color: number, dash: boolean) => {
      if (!pair) return;
      const a = px(SEATS[pair[0]]!), b = px(SEATS[pair[1]]!);
      g.lineStyle(2, color, 0.55);
      dash ? dashed(g, a.x, a.y, b.x, b.y, 4, 6) : g.lineBetween(a.x, a.y, b.x, b.y);
    };
    line(couple, C.gold, false);
    line(friends, C.green, false);
    line(rivals, 0x888888, true);
  }

  /** Point visé à l'écran pour un regard. */
  private targetPx(seat: number, t: GazeTarget, hostPos: number): Point | null {
    const me = px(SEATS[seat]!);
    if (typeof t === 'number') return px(SEATS[t]!);
    if (t === 'hote') return px(HOST_POINTS[hostPos]!);
    if (t === 'centre') return px({ x: 1, y: 2.5 });
    if (t === 'assiette') return { x: me.x + (isLeft(seat) ? 64 : -64), y: me.y };
    return null;
  }

  /** Flèches : actuelle (pleine), prochain tour (pointillée), tour d'après (pointillé clair) (B13). */
  private drawArrows(g: Phaser.GameObjects.Graphics, preview: Preview, after: (GazeInfo | null)[] | null): void {
    const s = this.s;
    const seats = this.showAll ? s.seats.map((ss, i) => (ss ? i : -1)).filter((i) => i >= 0) : this.selected !== null ? [this.selected] : [];
    const nextHost = preview.state.hostPos;
    for (const seat of seats) {
      const from = px(SEATS[seat]!);
      if (!this.showAll && this.report) {
        const cur = this.targetPx(seat, this.report.targets[seat] ?? null, s.hostPos);
        if (cur) arrow(g, from, cur, 0xe8dcc0, 0.9, false);
      }
      const info = preview.gazes[seat];
      if (info?.sure) {
        const to = this.targetPx(seat, info.target, nextHost);
        if (to) { arrow(g, from, to, 0xffffff, 1, true); this.text(to.x, to.y - 30, RULE_ICON[info.rule], 14); }
      } else if (info) {
        for (const o of info.options) {
          const to = this.targetPx(seat, o.target, nextHost);
          if (!to) continue;
          arrow(g, from, to, 0xffd75a, 0.9, true);
          const m = { x: from.x + (to.x - from.x) * 0.55, y: from.y + (to.y - from.y) * 0.55 };
          this.text(m.x, m.y, `${Math.round(o.p * 100)}%`, 12, '#ffd75a').setBackgroundColor('#000000aa');
        }
      }
      if (!this.showAll && after) {
        const a = after[seat];
        if (a?.sure) {
          const to = this.targetPx(seat, a.target, nextHost);
          if (to) arrow(g, from, to, 0xffffff, 0.3, true);
        } else if (a) this.text(from.x + (isLeft(seat) ? -30 : 30), from.y + 22, '?', 16, '#aaaaaa');
      }
    }
  }

  private drawGuests(preview: Preview): void {
    const s = this.s;
    s.seats.forEach((ss, seat) => {
      if (!ss) return;
      const guest = guestAt(s, seat)!;
      const { x, y } = px(SEATS[seat]!);
      const level = paleLevel(ss.gorgees, guest.sang);
      const shade = [0x8a8a8a, 0xa8a8a8, 0xc8c8c8, 0xececec][level]!;
      const head = this.add.circle(x, y, HEAD, shade);
      const mode = preview.state.seats[seat]!.topicState?.mode;
      const ring = seat === this.selected ? 0xffffff : mode === 'engage' || mode === 'ecoute' ? C.green : mode === 'ennuye' ? C.orange : 0x222222;
      head.setStrokeStyle(seat === this.selected || mode ? 3 : 1, ring);
      head.setInteractive(new Phaser.Geom.Circle(HEAD, HEAD, HEAD + 4), Phaser.Geom.Circle.Contains)
        .on('pointerdown', () => { this.selected = this.selected === seat ? null : seat; this.dirty = true; });
      this.layer.add(head);
      this.text(x, y + 2, ss.status === 'evanoui' ? 'zz' : guest.firstName.slice(0, 2), 15, '#222222');
      this.text(x, y + HEAD + 9, guest.firstName, 11, '#cccccc');
      // Pâleur : 0 à 3 gouttes blanches (lisible par les daltoniens, B13).
      const drops = this.add.graphics();
      for (let k = 0; k < level; k++) drops.fillStyle(0xffffff).fillCircle(x - 8 + k * 8, y - 14, 3).lineStyle(1, 0x333333).strokeCircle(x - 8 + k * 8, y - 14, 3);
      this.layer.add(drops);
      // Méfiance : points pleins, rouge clignotant à un point de l'accusation.
      const max = accusationThreshold(s, seat);
      const danger = ss.mefiance >= max - 1;
      for (let k = 0; k < max; k++) {
        const dot = this.add.circle(x - (max - 1) * 5 + k * 10, y - HEAD - 10, 4, k < ss.mefiance ? (danger ? C.red : C.ivory) : 0x000000)
          .setStrokeStyle(1, 0x888888);
        this.layer.add(dot);
        if (danger && k < ss.mefiance) this.tweens.add({ targets: dot, alpha: 0.2, duration: 400, yoyo: true, repeat: -1 });
      }
    });
  }

  private drawActionBar(): void {
    const s = this.s;
    const live = s.outcome === 'en_cours';
    const atH0 = moveHost(s.hostPos, this.move) === H0;
    const fifth: Action = atH0 ? { type: 'feindre' } : { type: 'attendre' };
    const sel = (type: string) => this.action?.type === type;
    const buttons: [string, boolean, () => void, boolean][] = [
      ['Mordre', live, () => this.choose({ type: 'mordre' }), sel('mordre')],
      ['Sujet', live && s.topicsUsed.length < s.topicsAvailable.length, () => { this.showTopics = !this.showTopics; this.dirty = true; }, sel('sujet') || this.showTopics],
      ['Vin', false, () => {}, false],
      ['Incident', false, () => {}, false],
      [atH0 ? 'Feindre\nde manger' : 'Attendre', live, () => this.choose(fifth), sel(fifth.type)],
    ];
    buttons.forEach(([label, enabled, onTap, active], i) => {
      const fill = this.action?.type === 'mordre' && this.action.confirmDeath && i === 0 ? C.red : active ? 0x5a4a20 : C.button;
      this.button(39 + i * 78, 668, 72, 56, label, enabled, onTap, fill);
    });
    if (this.showTopics) {
      const left = s.topicsAvailable.filter((t) => !s.topicsUsed.includes(t));
      left.forEach((t, i) => {
        const x = 195 + (i - (left.length - 1) / 2) * 110;
        const active = this.action?.type === 'sujet' && this.action.topic === t;
        this.button(x, 610, 100, 48, TOPIC_LABEL[t], true, () => this.choose({ type: 'sujet', topic: t }), active ? 0x5a4a20 : C.button);
      });
    }
    const deadly = this.action?.type === 'mordre' && this.action.confirmDeath;
    this.button(120, 738, 150, 52, deadly ? 'Confirmer la MORT' : 'Confirmer', live && !!this.action, () => this.confirm(), deadly ? C.red : 0x2f5a35);
    this.button(285, 738, 130, 52, 'Annuler', live && (this.move !== 0 || !!this.action), () => { this.resetChoice(); this.message = ''; });
  }

  private drawInfo(): void {
    let str = this.message;
    if (this.selected !== null && this.s.seats[this.selected]) {
      const g = guestAt(this.s, this.selected)!;
      const ss = this.s.seats[this.selected]!;
      const info = this.s.outcome === 'en_cours' ? predict(this.s, this.move, this.chosenAction).gazes[this.selected] : null;
      const why = info ? (info.sure ? RULE_TEXT[info.rule] : 'hasard (2 cibles possibles)') : '';
      str = `${g.firstName} ${g.lastName} · ${g.profession} · ${g.traits.join(', ')}\n`
        + `♥ ${g.interests.map((t) => TOPIC_LABEL[t]).join(', ')} · ✗ ${TOPIC_LABEL[g.aversion]} · perspicacité ${g.perspicacite} · sang ${ss.gorgees}/${g.sang}\n`
        + `Prochain regard : ${why}${str ? `\n${str}` : ''}`;
    }
    this.text(195, 800, str, 12, this.action?.type === 'mordre' && this.action.confirmDeath ? '#ff7070' : '#cccccc').setWordWrapWidth(370);
  }

  private drawEnd(): void {
    const s = this.s;
    const bg = this.add.rectangle(195, 422, 390, 844, 0x000000, 0.85).setInteractive();
    this.layer.add(bg);
    const minutes = Math.max(1 / 60, (Date.now() - this.stats.start) / 60000);
    const title = s.outcome === 'accuse' ? 'Accusé !' : s.outcome === 'mort' ? 'Un invité est mort.' : s.soif.bu >= s.soif.quota ? 'Service réussi' : 'Service fini, soif non comblée';
    const accuser = this.report?.accuser !== undefined ? `\n${guestAt(s, this.report.accuser)!.firstName} vous a démasqué.` : '';
    this.text(195, 300, title + accuser, 26);
    this.text(195, 400, [
      `Gorgées : ${s.soif.bu} / ${s.soif.quota}`,
      `Décisions : ${this.stats.decisions} (${(this.stats.decisions / minutes).toFixed(1)} par minute)`,
      `Tours avec risque : ${this.stats.risky}`,
      `Graine : ${s.seed}`,
    ].join('\n'), 16);
    this.button(195, 520, 180, 56, 'Rejouer', true, () => this.newDinner(), 0x2f5a35);
  }
}

function dashed(g: Phaser.GameObjects.Graphics, x1: number, y1: number, x2: number, y2: number, dash = 7, gap = 5): void {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len === 0) return;
  const dx = (x2 - x1) / len, dy = (y2 - y1) / len;
  for (let d = 0; d < len; d += dash + gap) {
    const e = Math.min(len, d + dash);
    g.lineBetween(x1 + dx * d, y1 + dy * d, x1 + dx * e, y1 + dy * e);
  }
}

/** Flèche entre deux têtes, raccourcie pour ne pas les recouvrir. */
function arrow(g: Phaser.GameObjects.Graphics, a: Point, b: Point, color: number, alpha: number, isDashed: boolean): void {
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  if (len < 2 * HEAD) return;
  const ux = (b.x - a.x) / len, uy = (b.y - a.y) / len;
  const x1 = a.x + ux * HEAD, y1 = a.y + uy * HEAD, x2 = b.x - ux * (HEAD + 2), y2 = b.y - uy * (HEAD + 2);
  g.lineStyle(2, color, alpha);
  isDashed ? dashed(g, x1, y1, x2, y2) : g.lineBetween(x1, y1, x2, y2);
  g.fillStyle(color, alpha).fillTriangle(x2, y2, x2 - ux * 10 - uy * 5, y2 - uy * 10 + ux * 5, x2 - ux * 10 + uy * 5, y2 - uy * 10 - ux * 5);
}
