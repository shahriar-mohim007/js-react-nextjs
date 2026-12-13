// EXERCISE: Generated types like Payload's payload-types.ts
// Solve the TODOs below. Run with: node 14-typescript-in-practice/generated-types-like-payload/exercise.ts

import type { Media, Page, Team } from './payload-types.ts';

const stamp = { createdAt: '2026-01-01', updatedAt: '2026-01-02' };
const hero: Media = { id: 'm1', alt: 'Hero', url: '/media/hero.jpg', ...stamp };
const leafs: Team = { id: 't1', name: 'Leafs', ...stamp };

const populated: Page = { id: 'p1', title: 'Home', slug: 'home', heroImage: hero, team: leafs, ...stamp };
const idsOnly: Page = { id: 'p2', title: 'About', slug: 'about', heroImage: 'm1', team: 't1', ...stamp };
const empty: Page = { id: 'p3', title: 'Empty', slug: 'empty', ...stamp };

// TODO 1: getHeroUrl(page): string | undefined
// Return heroImage.url only when heroImage is a populated Media object with a url.
function getHeroUrl(page: Page): string | undefined {
  return undefined; // replace
}

// TODO 2: getTeamName(page): string
// The team's name when populated, otherwise 'no team'.
function getTeamName(page: Page): string {
  return 'TODO'; // replace
}

// TODO 3: getTeamId(page): string | undefined
// Works for BOTH shapes: the string id itself, or the populated team's id. Missing -> undefined.
function getTeamId(page: Page): string | undefined {
  return undefined; // replace
}

console.log(getHeroUrl(populated), getHeroUrl(idsOnly), getHeroUrl(empty));
// Expected output: /media/hero.jpg undefined undefined

console.log(getTeamName(populated), getTeamName(idsOnly), getTeamName(empty));
// Expected output: Leafs no team no team

console.log(getTeamId(populated), getTeamId(idsOnly), getTeamId(empty));
// Expected output: t1 t1 undefined
