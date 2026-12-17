import { describe, expect, it } from 'vitest';
import { createPrototypeDinner, playTurn } from '../src/core/dinner';
import { computeGazes, predict, randomWeights, sees } from '../src/core/gaze';
import { mulberry32 } from '../src/core/rng';
import { distance, HOST_POSITIONS, hostPointIndex, VIS } from '../src/core/table';
import { randomTurn } from './helpers';

const pos = (name: string) => HOST_POSITIONS.indexOf(name as (typeof HOST_POSITIONS)[number]);

describe('table et vision précalculée (B4, B4 bis)', () => {
  it('distance entre places', () => {
    expect(distance(0, 4)).toBe(1); // G1 face à D1
    expect(distance(0, 1)).toBe(1);
    expect(distance(1, 7)).toBe(3); // G2 – D4
  });

  it("exemple du document : G2 regarde D2, l'hôte derrière D3 est masqué par le bouquet", () => {
    const s = createPrototypeDinner(1);
    expect(sees(s, 1, 5, hostPointIndex(pos('B6')))).toBe(false);
    // Même regard, hôte derrière D1 : 18° d'écart, la ligne passe au-dessus du bouquet.
    expect(sees(s, 1, 5, hostPointIndex(pos('B4')))).toBe(true);
  });

  it("un invité ne voit jamais derrière lui (positions derrière sa propre rangée)", () => {
    for (let cone = 0; cone < 4; cone++)
      for (let t = 0; t < 19; t++) {
        for (const p of ['B0', 'B1', 'B2', 'B3']) expect(VIS[cone]![1]![t]![hostPointIndex(pos(p))]).toBe(false);
        for (const p of ['B4', 'B5', 'B6', 'B7']) expect(VIS[cone]![5]![t]![hostPointIndex(pos(p))]).toBe(false);
      }
  });

  it('le myope voit moins loin, le perspicace plus large', () => {
    const count = (cone: number) => VIS[cone]!.flat(2).filter(Boolean).length;
    expect(count(2)).toBeLessThan(count(0));
    expect(count(1)).toBeGreaterThan(count(0));
  });
});

describe('règles de regard (B6)', () => {
  it('curieux : regarde l’hôte quand il bouge (règle 7)', () => {
    const p = predict(createPrototypeDinner(3), 1, { type: 'attendre' });
    expect(p.gazes[1]).toEqual({ sure: true, target: 'hote', rule: 7 });
  });

  it('jaloux : regarde l’hôte derrière son conjoint (règle 6)', () => {
    const p = predict(createPrototypeDinner(3), 1, { type: 'attendre' }); // H0 → B0, derrière Hortense
    expect(p.gazes[4]).toEqual({ sure: true, target: 'hote', rule: 6 });
  });

  it('sujet : passionnés engagés entre eux, aversion ennuyée (B9)', () => {
    const p = predict(createPrototypeDinner(3), 0, { type: 'sujet', topic: 'chasse' });
    expect(p.gazes[1]).toEqual({ sure: true, target: 4, rule: 5 }); // Gaston → Achille
    expect(p.gazes[4]).toEqual({ sure: true, target: 1, rule: 5 });
    expect(p.state.seats[0]!.topicState?.mode).toBe('ennuye'); // Hortense déteste la chasse
  });

  it("absence : le poids « hôte » monte de 10 par tour debout, maximum 65 (B8)", () => {
    const s = createPrototypeDinner(3);
    expect(randomWeights(s, 0).get('hote')).toBe(15);
    s.deboutTours = 3;
    expect(randomWeights(s, 0).get('hote')).toBe(45);
    s.deboutTours = 9;
    expect(randomWeights(s, 0).get('hote')).toBe(65);
  });

  it('rivaux : ne se regardent jamais au hasard', () => {
    const s = createPrototypeDinner(3);
    expect(randomWeights(s, 1).has(6)).toBe(false);
    expect(randomWeights(s, 6).has(1)).toBe(false);
  });

  it('règle 10 : toujours 2 cibles, probabilités qui font 1', () => {
    for (let seed = 0; seed < 50; seed++) {
      for (const g of computeGazes(createPrototypeDinner(seed), null)) {
        if (g && !g.sure) expect(g.options[0].p + g.options[1].p).toBeCloseTo(1);
      }
    }
  });
});

describe('prévisualisation = résultat réel (B15, étape 1)', () => {
  it('sur 1 000 tours au hasard : mêmes regards, tirage parmi les 2 cibles, mêmes témoins', () => {
    let turns = 0, bitesWithWitness = 0, randomGazes = 0, seed = 0;
    while (turns < 1000) {
      let s = createPrototypeDinner(seed);
      const rnd = mulberry32(seed++ + 1000);
      while (s.outcome === 'en_cours' && turns < 1000) {
        const { move, action } = randomTurn(s, rnd);
        const p = predict(s, move, action);
        const { state, report } = playTurn(s, move, action);
        turns++;
        expect(report.gazes).toEqual(p.gazes); // règles 1 à 9 exactes, options de la règle 10 identiques
        const expectedWitnesses: number[] = [];
        report.gazes.forEach((g, seat) => {
          if (!g) return;
          const t = report.targets[seat];
          const i = g.sure ? 0 : g.options.findIndex((o) => o.target === t);
          expect(i).toBeGreaterThanOrEqual(0); // jamais en dehors des cibles affichées
          if (!g.sure) randomGazes++;
          if (p.witnesses[seat]![i]) expectedWitnesses.push(seat);
          // Lassitude : jamais 3 tours d'affilée sur le même bavard.
          if (g.sure && g.rule === 8) expect(s.seats[seat]!.gazeStreak).not.toEqual({ target: t, count: 2 });
        });
        expect(report.witnesses).toEqual(expectedWitnesses);
        if (action.type === 'mordre') {
          const heat = p.heat[p.state.hostPos]!;
          expect(report.witnesses.length).toBeGreaterThanOrEqual(heat.sure);
          expect(report.witnesses.length).toBeLessThanOrEqual(heat.sure + heat.unsure);
          if (report.witnesses.length) bitesWithWitness++;
        }
        s = state;
      }
    }
    // Le test n'est pas vide : il y a eu des témoins et des regards au hasard.
    expect(bitesWithWitness).toBeGreaterThan(20);
    expect(randomGazes).toBeGreaterThan(500);
  });
});
