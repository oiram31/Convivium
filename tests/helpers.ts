import { validate } from '../src/core/actions';
import type { Action, DinnerState, Move } from '../src/core/types';

/** Joueur au hasard : choisit parmi les coups permis, en mordant souvent pour produire des témoins. */
export function randomTurn(s: DinnerState, rnd: () => number): { move: Move; action: Action } {
  const actions: Action[] = [
    { type: 'mordre' }, { type: 'attendre' }, { type: 'feindre' },
    ...s.topicsAvailable.map((topic): Action => ({ type: 'sujet', topic })),
  ];
  const legal: { move: Move; action: Action }[] = [];
  for (const move of [-2, -1, 0, 1, 2]) for (const action of actions) if (!validate(s, move, action)) legal.push({ move, action });
  const bites = legal.filter((c) => c.action.type === 'mordre');
  const pool = bites.length && rnd() < 0.5 ? bites : legal;
  return pool[Math.floor(rnd() * pool.length)]!;
}
