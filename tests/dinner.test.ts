import { describe, expect, it } from 'vitest';
import {
  createPrototypeDinner, paleLevel, playTurn, predictTurnAfter, PROTOTYPE_OPTIONS, turnRisk,
} from '../src/core/dinner';
import { predict } from '../src/core/gaze';
import { mulberry32 } from '../src/core/rng';
import { HOST_POSITIONS } from '../src/core/table';
import type { Action, DinnerState, Move } from '../src/core/types';
import { randomTurn } from './helpers';

const pos = (name: string) => HOST_POSITIONS.indexOf(name as (typeof HOST_POSITIONS)[number]);

function playRandomDinner(seed: number) {
  let s = createPrototypeDinner(seed);
  const rnd = mulberry32(seed);
  while (s.outcome === 'en_cours') {
    const { move, action } = randomTurn(s, rnd);
    s = playTurn(s, move, action).state;
  }
  return s;
}

describe('déterminisme (B5)', () => {
  it('même graine et mêmes actions donnent le même résultat', () => {
    for (let seed = 1; seed <= 20; seed++) expect(playRandomDinner(seed)).toEqual(playRandomDinner(seed));
  });

  it('la prévisualisation ne modifie pas l’état', () => {
    const s = createPrototypeDinner(7);
    const copy = structuredClone(s);
    predict(s, 1, { type: 'mordre' });
    expect(s).toEqual(copy);
  });
});

describe('témoins et méfiance (B4 bis, B8)', () => {
  /** Force un invité à regarder l'hôte : engagé dans un sujet sans partenaire (B9). */
  const staring = (seat: number): DinnerState => {
    const s = createPrototypeDinner(1);
    s.seats[seat]!.topicState = { topic: 'ragots', mode: 'engage', ticksLeft: 3 };
    return s;
  };

  it('un témoin perspicace accuse', () => {
    const s = staring(5); // Eugénie, perspicacité 5, voit B0 depuis D2
    const { state, report } = playTurn(s, 1, { type: 'mordre' }); // H0 → B0, mord Hortense
    expect(report.witnesses).toContain(5);
    expect(report.accuser).toBe(5);
    expect(state.outcome).toBe('accuse');
  });

  it('un témoin peu perspicace gagne +3', () => {
    // Achille (perspicacité 2, D1) regarde l'hôte ; on prend une graine où il est le seul témoin.
    for (let seed = 1; seed < 200; seed++) {
      const s = staring(4);
      s.seed = seed;
      s.hostPos = pos('B0');
      const { state, report } = playTurn(s, 1, { type: 'mordre' }); // B0 → B1, mord Gaston
      expect(report.witnesses).toContain(4);
      if (report.witnesses.length > 1) continue;
      expect(state.outcome).toBe('en_cours');
      expect(state.seats[4]!.mefiance).toBe(3);
      return;
    }
    throw new Error('aucune graine avec Achille seul témoin');
  });

  it('niveaux de pâleur', () => {
    expect([1, 2, 3, 4].map((g) => paleLevel(g, 5))).toEqual([1, 1, 2, 3]);
    expect(paleLevel(0, 5)).toBe(0);
    expect(paleLevel(2, 3)).toBe(3);
  });

  it('méfiance contagieuse en fin de service (conjoint et ami à distance ≤ 2)', () => {
    let s = createPrototypeDinner(1);
    s.seats[0]!.mefiance = 3; // Hortense → Achille (conjoint)
    s.seats[2]!.mefiance = 3; // Léonie → Eugénie (amie)
    for (let i = 0; i < 5; i++) s = playTurn(s, 0, { type: 'feindre' }).state;
    expect(s.service).toBe(1);
    expect(s.seats[4]!.mefiance).toBe(1);
    expect(s.seats[5]!.mefiance).toBe(1);
  });
});

describe('horizon et risque (B13, B21)', () => {
  it('prototype : 1 service de 10 tours', () => {
    let s = createPrototypeDinner(1, PROTOTYPE_OPTIONS);
    for (let i = 0; i < 10; i++) s = playTurn(s, 0, { type: 'feindre' }).state;
    expect(s.outcome).toBe('reussi');
    expect(predictTurnAfter(createPrototypeDinner(1, { ...PROTOTYPE_OPTIONS, turnsPerService: 1 }), 0, { type: 'attendre' })).toBeNull();
  });

  it('une morsure avec un œil incertain sur l’hôte compte comme risque', () => {
    let found = false;
    for (let seed = 0; seed < 300 && !found; seed++) {
      const s = createPrototypeDinner(seed, PROTOTYPE_OPTIONS);
      const p = predict(s, 1, { type: 'mordre' });
      if (p.heat[p.state.hostPos]!.unsure > 0) {
        expect(turnRisk(s, 1, { type: 'mordre' })).toBe(true);
        found = true;
      }
    }
    expect(found).toBe(true);
    // Rester sur place et attendre n'est jamais un risque.
    expect(turnRisk(createPrototypeDinner(1), 0, { type: 'attendre' })).toBe(false);
  });
});

describe('déroulement du dîner (B5, B7, B8)', () => {
  it('absence : debout +1, assis −1, feindre de manger remet à 0', () => {
    let s = createPrototypeDinner(1);
    const turns: [Move, Action, number][] = [
      [1, { type: 'attendre' }, 1], [0, { type: 'attendre' }, 2], [1, { type: 'attendre' }, 3],
      [-2, { type: 'attendre' }, 2], [0, { type: 'feindre' }, 0],
    ];
    for (const [move, action, expected] of turns) {
      s = playTurn(s, move, action).state;
      expect(s.deboutTours).toBe(expected);
    }
  });

  it('après 4 services de 5 tours, le dîner est réussi', () => {
    let s = createPrototypeDinner(1);
    for (let i = 0; i < 20; i++) s = playTurn(s, 0, { type: 'feindre' }).state;
    expect(s.tick).toBe(20);
    expect(s.outcome).toBe('reussi');
  });

  it('évanouissement : +1 méfiance pour tous, regards vers lui au tour suivant pendant 2 tours', () => {
    for (let seed = 1; seed < 200; seed++) {
      const s = createPrototypeDinner(seed);
      s.hostPos = pos('B5');
      s.seats[5]!.gorgees = 2; // Eugénie, sang 3
      const t1 = playTurn(s, 0, { type: 'mordre' });
      if (t1.report.witnesses.length) continue; // on cherche une morsure sans témoin
      expect(t1.state.seats[5]!.status).toBe('evanoui');
      expect(t1.state.seats[0]!.mefiance).toBeGreaterThanOrEqual(1);
      expect(t1.report.gazes.some((g) => g?.rule === 4)).toBe(false); // pas dès le tour même
      const t2 = playTurn(t1.state, 0, { type: 'attendre' });
      const t3 = playTurn(t2.state, 0, { type: 'attendre' });
      const t4 = playTurn(t3.state, 0, { type: 'attendre' });
      for (const t of [t2, t3]) expect(t.report.targets.filter((x, i) => i !== 5 && t.state.seats[i])).toEqual([5, 5, 5, 5, 5]);
      expect(t4.report.gazes.some((g) => g?.rule === 4)).toBe(false);
      return;
    }
    throw new Error('aucune graine sans témoin');
  });
});
