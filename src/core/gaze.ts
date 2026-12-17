// Calcul des regards (B6), vision (B4 bis) et prévisualisation (B5).
import { hash, hashFloat, SALT } from './rng';
import {
  above, below, CENTRE_POINT, distance, facing, hostPointIndex, HOST_POSITIONS, seatBehind, VIS,
} from './table';
import type { Action, DinnerState, GazeTarget, Guest, Move, SeatState } from './types';
import { applyAction, validate } from './actions';

export type Rule = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
export type GazeOption = { target: GazeTarget; p: number };
/** Regard prévu : exact (règles 1 à 9), ou 2 cibles possibles (règle 10). */
export type GazeInfo =
  | { sure: true; target: GazeTarget; rule: Rule }
  | { sure: false; rule: 10; options: [GazeOption, GazeOption] };

// --- Petits accès ---

export const guestAt = (s: DinnerState, seat: number): Guest | null => {
  const ss = s.seats[seat];
  return ss ? s.guests[ss.guestId]! : null;
};
export const hasTrait = (g: Guest, t: string) => g.traits.includes(t);
export const isAwake = (ss: SeatState) => ss.status !== 'evanoui' && ss.status !== 'endormi';
const partnerIn = (pair: [number, number] | undefined, seat: number): number | null =>
  !pair ? null : pair[0] === seat ? pair[1] : pair[1] === seat ? pair[0] : null;
export const spouseOf = (s: DinnerState, seat: number) => partnerIn(s.links.couple, seat);
export const rivalOf = (s: DinnerState, seat: number) => partnerIn(s.links.rivals, seat);
export const friendOf = (s: DinnerState, seat: number) => partnerIn(s.links.friends, seat);

/** Perspicacité effective : ivre −2, minimum 1 (B6). */
export function effectivePerspicacite(s: DinnerState, seat: number): number {
  const g = guestAt(s, seat)!;
  return Math.max(1, g.perspicacite - (s.seats[seat]!.status === 'ivre' ? 2 : 0));
}

// --- Vision ---

/** Index dans CONES : myope → portée 2, perspicacité effective 5 → 50°. */
export function coneIndex(s: DinnerState, seat: number): number {
  return (hasTrait(guestAt(s, seat)!, 'myope') ? 2 : 0) + (effectivePerspicacite(s, seat) >= 5 ? 1 : 0);
}

/** Point visé par un regard ; null si le regard ne voit rien d'utile (assiette, yeux fermés). */
export function targetPoint(target: GazeTarget, hostPos: number): number | null {
  if (typeof target === 'number') return target;
  if (target === 'hote') return hostPointIndex(hostPos);
  if (target === 'centre') return CENTRE_POINT;
  return null; // assiette (portée 0,8), miroir (Bourgogne), null
}

/** L'invité `seat`, regardant `target`, voit-il `point` (0..7 place, 8..17 position de l'hôte) ? */
export function sees(s: DinnerState, seat: number, target: GazeTarget, point: number, hostPos = s.hostPos): boolean {
  const t = targetPoint(target, hostPos);
  return t !== null && VIS[coneIndex(s, seat)]![seat]![t]![point]!;
}

/** Témoin d'une morsure : la position de l'hôte est dans son cône, sans obstacle (B4 bis). */
export const seesHost = (s: DinnerState, seat: number, target: GazeTarget, hostPos = s.hostPos) =>
  sees(s, seat, target, hostPointIndex(hostPos), hostPos);

// --- Règles de regard (B6) ---

const sure = (target: GazeTarget, rule: Rule): GazeInfo => ({ sure: true, target, rule });
const tieKey = (t: GazeTarget) => (typeof t === 'number' ? t : t === 'hote' ? 8 : 9);

function gazeOf(s: DinnerState, seat: number, victim: number | null): GazeInfo {
  const ss = s.seats[seat]!;
  const g = guestAt(s, seat)!;
  if (!isAwake(ss)) return sure(null, 1);
  if (seat === victim) return sure(null, 2);
  // Règle 3 (incidents, plats) : étape 3 de B15.
  const fw = s.faintWatch;
  if (fw && !fw.pending && fw.seat !== seat) return sure(fw.seat, 4);
  const ts = ss.topicState;
  if (ts && ts.mode !== 'ennuye') return sure(ts.partner ?? 'hote', 5);
  const spouse = spouseOf(s, seat);
  if (hasTrait(g, 'jaloux') && spouse !== null && seatBehind(s.hostPos) === spouse) return sure('hote', 6);
  if (hasTrait(g, 'curieux') && s.hostMovedThisTick) return sure('hote', 7);

  // Règle 8 : voisin bavard à distance ≤ 2, 50 %, lassitude après 2 tours.
  let best: { seat: number; bav: number; d: number } | null = null;
  for (let j = 0; j < s.seats.length; j++) {
    const o = s.seats[j];
    if (j === seat || !o || !isAwake(o) || distance(seat, j) > 2) continue;
    if (ss.gazeStreak.target === j && ss.gazeStreak.count >= 2) continue;
    const bav = guestAt(s, j)!.bavardage + (o.status === 'ivre' ? 2 : 0);
    const d = distance(seat, j);
    if (bav >= 5 && (!best || bav > best.bav || (bav === best.bav && d < best.d))) best = { seat: j, bav, d };
  }
  if (best && hashFloat(s.seed, s.tick, seat, SALT.bavard) < 0.5) return sure(best.seat, 8);

  if (hasTrait(g, 'gourmand') && s.service <= 1 && hashFloat(s.seed, s.tick, seat, SALT.gourmand) < 0.6) {
    return sure('assiette', 9);
  }
  return randomGaze(s, seat);
}

/** Règle 10 : pondérations, puis les 2 cibles les plus probables (B6). */
export function randomWeights(s: DinnerState, seat: number): Map<GazeTarget, number> {
  const g = guestAt(s, seat)!;
  const ennuye = s.seats[seat]!.topicState?.mode === 'ennuye' ? 3 : 1;
  const rival = rivalOf(s, seat);
  const w = new Map<GazeTarget, number>();
  const add = (t: GazeTarget, n: number) => w.set(t, (w.get(t) ?? 0) + n);

  add('assiette', hasTrait(g, 'timide') ? 60 : 30);
  const near = [above(seat), below(seat), facing(seat)];
  // Voisin manquant, place vide ou rival : le poids passe à « assiette » (B4, B10).
  for (const j of near) (j !== null && s.seats[j] && j !== rival ? add(j, 15) : add('assiette', 15));
  add('hote', Math.min(65, 15 + 10 * s.deboutTours) * ennuye);
  const others = s.seats
    .map((o, j) => (o && j !== seat && j !== rival && !near.includes(j) ? j : -1))
    .filter((j) => j >= 0);
  const autre = others.length ? others[hash(s.seed, s.tick, seat, SALT.autre) % others.length]! : 'assiette';
  add(autre, 10 * ennuye);
  const friend = friendOf(s, seat);
  if (friend !== null && w.has(friend)) w.set(friend, w.get(friend)! * 2);
  return w;
}

function randomGaze(s: DinnerState, seat: number): GazeInfo {
  const sorted = [...randomWeights(s, seat)].sort(
    (a, b) => b[1] - a[1] || hash(s.seed, s.tick, seat, SALT.tri, tieKey(a[0])) - hash(s.seed, s.tick, seat, SALT.tri, tieKey(b[0])),
  );
  const [a, b] = sorted as [[GazeTarget, number], [GazeTarget, number]];
  const total = a[1] + b[1];
  return { sure: false, rule: 10, options: [{ target: a[0], p: a[1] / total }, { target: b[0], p: b[1] / total }] };
}

/** Regards de tous les invités pour l'état donné (après l'action). null = place vide. */
export function computeGazes(s: DinnerState, victim: number | null): (GazeInfo | null)[] {
  return s.seats.map((ss, seat) => (ss ? gazeOf(s, seat, victim) : null));
}

/** Tirage réel, au moment de confirmer : uniquement entre les 2 cibles affichées (B6). */
export function drawGaze(s: DinnerState, seat: number, info: GazeInfo): GazeTarget {
  if (info.sure) return info.target;
  return hashFloat(s.seed, s.tick, seat, SALT.tirage) < info.options[0].p ? info.options[0].target : info.options[1].target;
}

/** Yeux sur une position de l'hôte : sûrs, et incertains (« 1? »). Base de la carte de chaleur. */
export function eyesOn(s: DinnerState, gazes: (GazeInfo | null)[], hostPos: number) {
  let sureEyes = 0, unsure = 0;
  gazes.forEach((g, seat) => {
    if (!g) return;
    const hits = (g.sure ? [g.target] : g.options.map((o) => o.target)).map((t) => seesHost(s, seat, t, hostPos));
    if (hits.every(Boolean)) sureEyes++;
    else if (hits.some(Boolean)) unsure++;
  });
  return { sure: sureEyes, unsure };
}

export interface Preview {
  state: DinnerState;               // copie après déplacement et action
  gazes: (GazeInfo | null)[];
  /** Témoins annoncés : par invité, un booléen par cible possible (1 si regard exact, 2 sinon). */
  witnesses: (boolean[] | null)[];
  heat: { sure: number; unsure: number }[]; // une entrée par position de l'hôte
}

/** Prévisualisation (B5, étape 1) : calcule sur une copie, n'avance jamais le hasard. */
export function predict(s: DinnerState, move: Move, action: Action): Preview {
  const err = validate(s, move, action);
  if (err) throw new Error(err);
  const next = structuredClone(s);
  applyAction(next, move, action);
  const victim = action.type === 'mordre' ? seatBehind(next.hostPos) : null;
  const gazes = computeGazes(next, victim);
  const witnesses = gazes.map((g, seat) => {
    if (!g) return null;
    const targets = g.sure ? [g.target] : g.options.map((o) => o.target);
    return targets.map((t) => victim !== null && seat !== victim && seesHost(next, seat, t));
  });
  const heat = HOST_POSITIONS.map((_, p) => eyesOn(next, gazes, p));
  return { state: next, gazes, witnesses, heat };
}
