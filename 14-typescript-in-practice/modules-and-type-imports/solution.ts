// SOLUTION: Modules and type imports

// TODO 1
import { MAX_ROSTER, type Player, type Team } from './types.ts';

// TODO 2
export type RosterSummary = { name: string; count: number; full: boolean };

// TODO 3
function summarize(team: Team): RosterSummary {
  return { name: team.name, count: team.players.length, full: team.players.length >= MAX_ROSTER };
}

const players: Player[] = [{ name: 'Ana', number: 9 }, { name: 'Ben', number: 4 }, { name: 'Cara', number: 7 }];
console.log(summarize({ name: 'Leafs', players }));
// Output: { name: 'Leafs', count: 3, full: true }

console.log(summarize({ name: 'Bruins', players: players.slice(0, 1) }));
// Output: { name: 'Bruins', count: 1, full: false }
