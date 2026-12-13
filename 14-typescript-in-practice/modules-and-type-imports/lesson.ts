// Topic: Modules and type imports
// Files: types.ts (shared types), roster.ts (functions), lesson.ts (this file).

// 1. import type: ONLY FOR TYPES. IT IS ERASED, SO IT NEVER EXISTS AT RUNTIME.
import type { Player, Team } from './types.ts';

// 2. A NORMAL import FOR REAL VALUES (functions, constants).
//    The `type` keyword inside braces mixes both in one line.
import { addPlayer, rosterStatus, type RosterStatus } from './roster.ts';
import { MAX_ROSTER } from './types.ts';

// 3. THE FILE EXTENSION '.ts' IS REQUIRED: Node runs these files directly.
//    (A bundler like Next.js lets you leave it off; Node does not.)

// Why import type? Node only STRIPS types. Writing `import { Player } from './types.ts'`
// would stay in the output and crash: there is no value called Player in that file.

const start: Team = { name: 'Leafs', players: [] };
const ana: Player = { name: 'Ana', number: 9 };

let team = addPlayer(start, ana);
console.log(team.players.length, rosterStatus(team));
// Output: 1 open

team = addPlayer(team, { name: 'Ben', number: 4 });
team = addPlayer(team, { name: 'Cara', number: 7 });
team = addPlayer(team, { name: 'Dan', number: 1 }); // ignored, roster full
const status: RosterStatus = rosterStatus(team);
console.log(team.players.length, status, MAX_ROSTER);
// Output: 3 full 3

// @ts-expect-error 'closed' is not a RosterStatus
const wrong: RosterStatus = 'closed';
console.log(wrong);
// Output: closed

// addPlayer returned new objects, so the original is untouched.
console.log(start.players.length);
// Output: 0
