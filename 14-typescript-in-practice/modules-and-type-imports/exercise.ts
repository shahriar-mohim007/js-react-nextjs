// EXERCISE: Modules and type imports
// Solve the TODOs below. Run with: node 14-typescript-in-practice/modules-and-type-imports/exercise.ts
// Uses the shared ./types.ts (read it first).

// TODO 1: this import is untyped-friendly but incomplete.
// Change it to ALSO import the types Player and Team, using `type` inside the braces:
//   import { MAX_ROSTER, type Player, type Team } from './types.ts';
import { MAX_ROSTER } from './types.ts';

// TODO 2: export a type RosterSummary = { name: string; count: number; full: boolean }
// (put it right here, with the `export type` keywords)

// TODO 3: write summarize(team: Team): RosterSummary
// full is true when the player count reaches MAX_ROSTER.
// Replace the loose `any` starter below.
function summarize(team: any): any {
  return { name: 'TODO', count: 0, full: false };
}

const players = [{ name: 'Ana', number: 9 }, { name: 'Ben', number: 4 }, { name: 'Cara', number: 7 }];
console.log(summarize({ name: 'Leafs', players }));
// Expected output: { name: 'Leafs', count: 3, full: true }

console.log(summarize({ name: 'Bruins', players: players.slice(0, 1) }));
// Expected output: { name: 'Bruins', count: 1, full: false }
