import { describe, expect, it } from 'vitest';
import { validate } from '../src/core/actions';
import { createPrototypeDinner, playTurn } from '../src/core/dinner';
import { HOST_POSITIONS } from '../src/core/table';

const pos = (name: string) => HOST_POSITIONS.indexOf(name as (typeof HOST_POSITIONS)[number]);

describe('validation des actions (B7)', () => {
  it('déplacement de 0 à 2 positions, 1 seulement si grisé', () => {
    const s = createPrototypeDinner(1);
    expect(validate(s, 2, { type: 'attendre' })).toBeNull();
    expect(validate(s, -3, { type: 'attendre' })).not.toBeNull();
    s.hostGrise = 1;
    expect(validate(s, 2, { type: 'attendre' })).not.toBeNull();
    expect(validate(s, -1, { type: 'attendre' })).toBeNull();
  });

  it('mordre : seulement derrière un invité, jamais un pieux', () => {
    const s = createPrototypeDinner(1);
    expect(validate(s, 0, { type: 'mordre' })).not.toBeNull(); // H0
    expect(validate(s, 1, { type: 'mordre' })).toBeNull();     // B0, Hortense
    s.hostPos = pos('B3');
    expect(validate(s, 0, { type: 'mordre' })).not.toBeNull(); // G4 vide
    s.hostPos = pos('B6');
    expect(validate(s, 0, { type: 'mordre' })).toMatch(/croix/); // Edmond est pieux
  });

  it('une morsure mortelle demande une confirmation, et perd la partie', () => {
    const s = createPrototypeDinner(1);
    s.hostPos = pos('B5'); // Eugénie, sang 3
    s.seats[5]!.gorgees = 3;
    expect(validate(s, 0, { type: 'mordre' })).toMatch(/confirmation/);
    expect(playTurn(s, 0, { type: 'mordre', confirmDeath: true }).state.outcome).toBe('mort');
  });

  it('sujet : une seule fois par dîner, parmi les sujets disponibles', () => {
    const s = createPrototypeDinner(1);
    expect(validate(s, 0, { type: 'sujet', topic: 'art' })).not.toBeNull();
    const next = playTurn(s, 0, { type: 'sujet', topic: 'chasse' }).state;
    expect(validate(next, 0, { type: 'sujet', topic: 'chasse' })).not.toBeNull();
  });

  it('feindre de manger : seulement en H0', () => {
    const s = createPrototypeDinner(1);
    expect(validate(s, 0, { type: 'feindre' })).toBeNull();
    expect(validate(s, 1, { type: 'feindre' })).not.toBeNull();
  });
});
