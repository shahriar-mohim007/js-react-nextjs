// Shared types for this topic. Types are erased at runtime; MAX_ROSTER is a real value.
export type Player = { name: string; number: number };

export type Team = {
  name: string;
  players: Player[];
};

export const MAX_ROSTER = 3;
