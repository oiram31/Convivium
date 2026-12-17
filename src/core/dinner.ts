// Déroulement d'un dîner : un tour dans l'ordre exact de B5.
import { addMefiance, accusationThreshold, applyAction, validate } from './actions';
import {
  computeGazes, drawGaze, effectivePerspicacite, friendOf, guestAt, isAwake, predict, sees, seesHost, spouseOf,
  type GazeInfo,
} from './gaze';
import { distance, H0, seatBehind } from './table';
import type { Action, DinnerState, GazeTarget, Guest, Links, Move, SeatState, Topic } from './types';

export interface TurnReport {
  gazes: (GazeInfo | null)[];    // regards annoncés pour ce tour
  targets: GazeTarget[];         // regards réels après tirage
  witnesses: number[];
  accuser?: number;
}

/** Niveau de pâleur 0..3 (B8). */
export function paleLevel(gorgees: number, sang: number): number {
  if (gorgees <= 0) return 0;
  if (gorgees >= sang - 1) return 3;
  if (gorgees >= Math.ceil(sang / 2)) return 2;
  return 1;
}

/** Perspicacité requise pour remarquer un niveau de pâleur (B8, professions B11). */
function requiredToNotice(g: Guest, level: number): number {
  if (g.role === 'medecin' || g.profession === 'medecin') return 1;
  const base = level === 1 ? 5 : level === 2 ? 3 : 2;
  return g.profession === 'peintre' || g.profession === 'couturier' ? base - 1 : base;
}

/** Joue un tour : valide, applique, résout (B5). Ne modifie pas `s`. */
export function playTurn(s: DinnerState, move: Move, action: Action): { state: DinnerState; report: TurnReport } {
  const err = validate(s, move, action);
  if (err) throw new Error(err);
  const st = structuredClone(s);
  // 2. Déplacement puis action.
  applyAction(st, move, action);
  const report: TurnReport = { gazes: [], targets: [], witnesses: [] };
  if (st.outcome === 'mort') return { state: st, report };

  // 3. Résolution des regards (tirage de la règle 10 maintenant).
  const victim = action.type === 'mordre' ? seatBehind(st.hostPos) : null;
  report.gazes = computeGazes(st, victim);
  report.targets = report.gazes.map((g, seat) => (g ? drawGaze(st, seat, g) : null));
  st.seats.forEach((ss, seat) => {
    if (!ss) return;
    const t = report.targets[seat]!;
    ss.gazeStreak = ss.gazeStreak.target === t ? { target: t, count: ss.gazeStreak.count + 1 } : { target: t, count: 1 };
  });

  // 4. Témoins de la morsure.
  if (victim !== null) {
    report.witnesses = st.seats
      .map((ss, seat) => (ss && seat !== victim && seesHost(st, seat, report.targets[seat]!) ? seat : -1))
      .filter((seat) => seat >= 0);
    for (const seat of report.witnesses) {
      const g = guestAt(st, seat)!;
      if (g.role === 'abbe' || effectivePerspicacite(st, seat) >= 4) {
        st.outcome = 'accuse';
        report.accuser = seat;
        st.log.push(`T${st.tick} ${g.firstName} vous accuse !`);
        return { state: st, report };
      }
      addMefiance(st, seat, 3);
    }
  }

  // 5. Pâleur remarquée : +1 par niveau nouveau, jamais plus de +1 par tour et par paire (+2 conjoint).
  st.seats.forEach((ss, seat) => {
    const t = report.targets[seat];
    if (!ss || !isAwake(ss) || t === null || t === undefined) return;
    const g = guestAt(st, seat)!;
    st.seats.forEach((o, k) => {
      if (!o || k === seat || o.status === 'evanoui') return; // l'évanoui : déjà couvert par le +1 (B7)
      const level = paleLevel(o.gorgees, guestAt(st, k)!.sang);
      if (level <= (ss.seenPaleLevels[k] ?? 0) || !sees(st, seat, t, k)) return;
      if (effectivePerspicacite(st, seat) < requiredToNotice(g, level)) return;
      ss.seenPaleLevels[k] = level;
      addMefiance(st, seat, spouseOf(st, seat) === k ? 2 : 1);
    });
  });

  // 6. Accusation.
  if (checkAccusation(st, report)) return { state: st, report };

  // 7. Minuteurs.
  for (const ss of st.seats) {
    if (ss?.topicState && --ss.topicState.ticksLeft <= 0) delete ss.topicState;
  }
  const fw = st.faintWatch;
  if (fw) {
    if (fw.pending) fw.pending = false;
    else if (--fw.ticksLeft <= 0) delete st.faintWatch;
  }

  // 8. Absence.
  if (st.hostPos !== H0) st.deboutTours++;
  else st.deboutTours = action.type === 'feindre' ? 0 : Math.max(0, st.deboutTours - 1);

  // 9. Tour suivant, fin de service, fin du dîner.
  st.tick++;
  if (st.tick % st.turnsPerService === 0) {
    endService(st);
    if (checkAccusation(st, report)) return { state: st, report };
    if (st.tick >= st.services * st.turnsPerService) st.outcome = 'reussi';
  }
  return { state: st, report };
}

function checkAccusation(st: DinnerState, report: TurnReport): boolean {
  const seat = st.seats.findIndex((ss, j) => ss && ss.mefiance >= accusationThreshold(st, j));
  if (seat < 0) return false;
  st.outcome = 'accuse';
  report.accuser = seat;
  st.log.push(`T${st.tick} ${guestAt(st, seat)!.firstName} vous accuse !`);
  return true;
}

/** Fin de service : contagion de la méfiance (B8), réveils, nouveau service. */
function endService(st: DinnerState): void {
  const snapshot = st.seats.map((ss) => ss?.mefiance ?? 0);
  st.seats.forEach((ss, j) => {
    if (!ss || snapshot[j]! < 3) return;
    for (const k of [spouseOf(st, j), friendOf(st, j)]) {
      if (k !== null && st.seats[k] && distance(j, k) <= 2) addMefiance(st, k, 1);
    }
  });
  st.service++;
  st.globalBlindUsedThisService = false;
  delete st.faintWatch;
  for (const ss of st.seats) if (ss && !isAwake(ss)) ss.status = 'normal';
}

// --- Horizon et risque (B13, B21) ---

/**
 * Regards du tour d'après (n+2), en supposant que l'hôte attend sans bouger.
 * null si le dîner serait fini. Une entrée non sûre = « ? » à l'écran.
 */
export function predictTurnAfter(s: DinnerState, move: Move, action: Action): (GazeInfo | null)[] | null {
  const { state } = playTurn(s, move, action);
  return state.outcome === 'en_cours' ? predict(state, 0, { type: 'attendre' }).gazes : null;
}

/**
 * Tour « avec risque » (B21) : morsure avec un œil incertain sur la position de l'hôte,
 * ou déplacement alors qu'un regard du tour n+2 est « ? ».
 */
export function turnRisk(s: DinnerState, move: Move, action: Action): boolean {
  const p = predict(s, move, action);
  if (action.type === 'mordre' && p.heat[p.state.hostPos]!.unsure > 0) return true;
  return move !== 0 && (predictTurnAfter(s, move, action)?.some((g) => g && !g.sure) ?? false);
}

/** Réglages du prototype (B15, étape 2) : 1 service de 10 tours, quota du dîner 1. */
export const PROTOTYPE_OPTIONS = { services: 1, turnsPerService: 10, quota: 4 };

// --- Prototype : 6 invités codés en dur (B15, étape 1) ---

const g = (
  id: string, firstName: string, lastName: string, gender: 'F' | 'M', profession: string, traits: string[],
  interests: [Topic, Topic], aversion: Topic, perspicacite: number, sang: number, bavardage: number,
): Guest => ({
  id, firstName, lastName, gender, profession, traits, interests, aversion, perspicacite, sang, bavardage,
  tolerance: 3, look: { head: 0, hair: 0, accessory: 0, color: 0 }, memory: { mefiance: 0, timesPale: 0, dinnersAttended: 0 },
});

/** Places G1-G3 (0..2) et D1-D3 (4..6) ; G4 et D4 vides. */
export const PROTOTYPE_GUESTS: [number, Guest][] = [
  [0, g('hortense', 'Hortense', 'Delaroche', 'F', 'rentier', ['gourmand', 'timide'], ['opera', 'ragots'], 'chasse', 2, 5, 3)],
  [1, g('gaston', 'Gaston', 'Valmont', 'M', 'officier', ['curieux', 'robuste'], ['chasse', 'politique'], 'art', 4, 6, 2)],
  [2, g('leonie', 'Léonie', 'Bastide', 'F', 'peintre', ['bavard', 'mondain'], ['art', 'voyages'], 'affaires', 3, 4, 5)],
  [4, g('achille', 'Achille', 'Fontenay', 'M', 'banquier', ['jaloux', 'sceptique'], ['affaires', 'chasse'], 'opera', 2, 5, 3)],
  [5, g('eugenie', 'Eugénie', 'Lacombe', 'F', 'notaire', ['observateur', 'anemique'], ['ragots', 'sciences'], 'politique', 5, 3, 4)],
  [6, g('edmond', 'Edmond', 'Morvan', 'M', 'professeur', ['myope', 'pieux'], ['sciences', 'voyages'], 'ragots', 1, 4, 2)],
];
/** Couple Hortense–Achille (face à face), rivaux Gaston–Edmond, amies Léonie–Eugénie. */
export const PROTOTYPE_LINKS: Links = { couple: [0, 4], rivals: [1, 6], friends: [2, 5] };

export function createPrototypeDinner(
  seed: number,
  opts: { services?: number; turnsPerService?: number; quota?: number; topics?: Topic[] } = {},
): DinnerState {
  const seats: (SeatState | null)[] = Array(8).fill(null);
  const guests: Record<string, Guest> = {};
  for (const [seat, guest] of PROTOTYPE_GUESTS) {
    guests[guest.id] = guest;
    seats[seat] = {
      guestId: guest.id, gorgees: 0, verres: 0, mefiance: 0, status: 'normal', statusTimer: 0,
      seenPaleLevels: {}, gazeStreak: { target: null, count: 0 },
    };
  }
  return {
    seed, tick: 0, service: 0, manor: 'paris', seats, guests, links: PROTOTYPE_LINKS,
    hostPos: H0, hostMovedThisTick: false, hostGrise: 0, deboutTours: 0, globalBlindUsedThisService: false,
    soif: { quota: opts.quota ?? 4, bu: 0 }, vin: 8, incidents: 0, topicsUsed: [],
    topicsAvailable: opts.topics ?? ['chasse', 'opera', 'sciences'], faints: 0,
    services: opts.services ?? 4, turnsPerService: opts.turnsPerService ?? 5, log: [], outcome: 'en_cours',
  };
}
