// SOLUTION: Generated types like Payload's payload-types.ts

import type { Media, Page, Team } from './payload-types.ts';

const stamp = { createdAt: '2026-01-01', updatedAt: '2026-01-02' };
const hero: Media = { id: 'm1', alt: 'Hero', url: '/media/hero.jpg', ...stamp };
const leafs: Team = { id: 't1', name: 'Leafs', ...stamp };

const populated: Page = { id: 'p1', title: 'Home', slug: 'home', heroImage: hero, team: leafs, ...stamp };
const idsOnly: Page = { id: 'p2', title: 'About', slug: 'about', heroImage: 'm1', team: 't1', ...stamp };
const empty: Page = { id: 'p3', title: 'Empty', slug: 'empty', ...stamp };

// TODO 1
function getHeroUrl(page: Page): string | undefined {
  const hero = page.heroImage;
  return hero && typeof hero === 'object' ? (hero.url ?? undefined) : undefined;
}

// TODO 2
function getTeamName(page: Page): string {
  const team = page.team;
  return team && typeof team === 'object' ? team.name : 'no team';
}

// TODO 3
function getTeamId(page: Page): string | undefined {
  const team = page.team;
  if (!team) {
    return undefined;
  }
  return typeof team === 'string' ? team : team.id;
}

console.log(getHeroUrl(populated), getHeroUrl(idsOnly), getHeroUrl(empty));
// Output: /media/hero.jpg undefined undefined

console.log(getTeamName(populated), getTeamName(idsOnly), getTeamName(empty));
// Output: Leafs no team no team

console.log(getTeamId(populated), getTeamId(idsOnly), getTeamId(empty));
// Output: t1 t1 undefined
