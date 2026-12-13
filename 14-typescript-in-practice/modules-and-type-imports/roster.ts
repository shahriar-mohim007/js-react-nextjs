// Helper module used by lesson.ts. Imports only the TYPES it needs, so the import vanishes at runtime.
import type { Player, Team } from './types.ts';
import { MAX_ROSTER } from './types.ts';

export function addPlayer(team: Team, player: Player): Team {
  if (team.players.length >= MAX_ROSTER) {
    return team; // roster full, unchanged
  }
  return { ...team, players: [...team.players, player] };
}

// A type can be exported next to the function that uses it.
export type RosterStatus = 'open' | 'full';

export function rosterStatus(team: Team): RosterStatus {
  return team.players.length >= MAX_ROSTER ? 'full' : 'open';
}
