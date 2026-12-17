// Validation et application des actions du joueur (B7, B9).
import { hashFloat, SALT } from './rng';
import { distance, facing, H0, moveHost, row, seatBehind } from './table';
import type { Action, DinnerState, Move, Topic } from './types';
import { guestAt, hasTrait, isAwake } from './gaze';

/** Méfiance qui déclenche l'accusation : 5, ou 6 pour un sceptique (B8). */
export const accusationThreshold = (s: DinnerState, seat: number) => (hasTrait(guestAt(s, seat)!, 'sceptique') ? 6 : 5);

export function addMefiance(s: DinnerState, seat: number, n: number): void {
  const ss = s.seats[seat]!;
  ss.mefiance = Math.max(0, Math.min(accusationThreshold(s, seat), ss.mefiance + n));
}

/** Gorgées prises par une morsure : +1 bonus sur un invité ivre (B7). */
export const biteAmount = (s: DinnerState, seat: number) => (s.seats[seat]!.status === 'ivre' ? 2 : 1);

/** Renvoie la raison du refus, ou null si l'action est permise. */
export function validate(s: DinnerState, move: Move, action: Action): string | null {
  if (s.outcome !== 'en_cours') return 'Le dîner est terminé.';
  const maxMove = s.hostGrise > 0 ? 1 : 2;
  if (!Number.isInteger(move) || Math.abs(move) > maxMove) return `Déplacement limité à ${maxMove} position(s).`;
  const pos = moveHost(s.hostPos, move);
  switch (action.type) {
    case 'mordre': {
      const v = seatBehind(pos);
      if (v === null || !s.seats[v]) return 'Personne à mordre ici.';
      const g = guestAt(s, v)!;
      if (hasTrait(g, 'pieux')) return `${g.firstName} porte une croix.`;
      if (s.seats[v]!.gorgees + biteAmount(s, v) > g.sang && !action.confirmDeath) {
        return `Mordre ${g.firstName} le tuerait : confirmation requise.`;
      }
      return null;
    }
    case 'sujet':
      if (!s.topicsAvailable.includes(action.topic)) return 'Sujet indisponible.';
      if (s.topicsUsed.includes(action.topic)) return 'Sujet déjà utilisé ce dîner.';
      return null;
    case 'feindre':
      return pos === H0 ? null : "Il faut être assis en H0 pour feindre de manger.";
    case 'attendre':
      return null;
  }
}

/** Applique le déplacement puis les effets de l'action (B5, étape 2). Modifie `s`. */
export function applyAction(s: DinnerState, move: Move, action: Action): void {
  s.hostPos = moveHost(s.hostPos, move);
  s.hostMovedThisTick = move !== 0;
  if (s.hostGrise > 0) s.hostGrise--;

  if (action.type === 'mordre') bite(s, seatBehind(s.hostPos)!);
  if (action.type === 'sujet') launchTopic(s, action.topic);
}

function bite(s: DinnerState, v: number): void {
  const ss = s.seats[v]!;
  const g = guestAt(s, v)!;
  const n = biteAmount(s, v);
  if (ss.status === 'ivre') s.hostGrise = 1;
  ss.gorgees += n;
  s.soif.bu += n;
  s.log.push(`T${s.tick} morsure ${g.firstName} (${ss.gorgees}/${g.sang})`);
  if (ss.gorgees > g.sang) {
    s.outcome = 'mort';
    return;
  }
  if (ss.gorgees === g.sang) {
    // Évanouissement (B7) : regards au tour suivant, 2 tours (1 si l'aveuglement global est pris).
    ss.status = 'evanoui';
    s.faints++;
    s.faintWatch = { seat: v, ticksLeft: s.globalBlindUsedThisService ? 1 : 2, pending: true };
    s.globalBlindUsedThisService = true;
    s.seats.forEach((o, j) => o && j !== v && addMefiance(s, j, 1));
    s.log.push(`T${s.tick} ${g.firstName} s'évanouit`);
  }
}

/** L'invité de `pool` le plus proche de `seat` : distance, puis celui d'en face, puis celui d'au-dessus. */
function nearest(seat: number, pool: number[]): number | undefined {
  return [...pool].sort(
    (a, b) => distance(seat, a) - distance(seat, b) || +(b === facing(seat)) - +(a === facing(seat)) || row(a) - row(b) || a - b,
  )[0];
}

function launchTopic(s: DinnerState, topic: Topic): void {
  s.topicsUsed.push(topic);
  s.log.push(`T${s.tick} sujet ${topic}`);
  const awake = s.seats.map((o, j) => (o && isAwake(o) ? j : -1)).filter((j) => j >= 0);
  const engaged = awake.filter((j) => {
    const g = guestAt(s, j)!;
    return g.interests.includes(topic) && !hasTrait(g, 'timide');
  });
  for (const j of awake) {
    const g = guestAt(s, j)!;
    const ss = s.seats[j]!;
    if (engaged.includes(j)) {
      ss.topicState = { topic, mode: 'engage', ticksLeft: 3, partner: nearest(j, engaged.filter((k) => k !== j)) };
    } else if (g.aversion === topic) {
      ss.topicState = { topic, mode: 'ennuye', ticksLeft: 3 };
    } else {
      // Les autres écoutent : toujours un mondain voisin, sinon 50 % si un engagé est à distance ≤ 2 (B9).
      const mondain = engaged.filter((k) => distance(j, k) === 1 && hasTrait(guestAt(s, k)!, 'mondain'));
      const close = engaged.filter((k) => distance(j, k) <= 2);
      const partner = mondain.length
        ? nearest(j, mondain)
        : close.length && hashFloat(s.seed, s.tick, j, SALT.ecoute) < 0.5 ? nearest(j, close) : undefined;
      if (partner !== undefined) ss.topicState = { topic, mode: 'ecoute', ticksLeft: 2, partner };
    }
  }
}
