// Topic: Generated types like Payload's payload-types.ts
// A CMS (content management system) can generate TypeScript types from your content setup.
// Read ./payload-types.ts first. Two patterns appear everywhere in it:
//   - relationship fields are  string | Media  (an id, or the full object once "populated")
//   - optional + nullable fields look like  url?: string | null

import type { Media, Page, Team } from './payload-types.ts';

const stamp = { createdAt: '2026-01-01', updatedAt: '2026-01-02' };

const logo: Media = { id: 'm1', alt: 'Leafs logo', url: '/media/leafs.png', ...stamp };
const brokenLogo: Media = { id: 'm2', alt: 'No file yet', url: null, ...stamp };

const teamWithLogo: Team = { id: 't1', name: 'Leafs', logo, ...stamp }; // populated
const teamWithId: Team = { id: 't2', name: 'Bruins', logo: 'm9', ...stamp }; // just an id
const teamNoLogo: Team = { id: 't3', name: 'Oilers', ...stamp }; // missing

// 1. THE UNION FORCES YOU TO CHECK WHICH SHAPE YOU GOT
// @ts-expect-error logo may be a string (or null/undefined), so .url is not safe
console.log(teamWithLogo.logo.url);
// Output: /media/leafs.png

// 2. typeof x === 'object' NARROWS string | Media TO Media (null is guarded first)
function getLogoUrl(team: Team): string | undefined {
  const logoField = team.logo;
  return logoField && typeof logoField === 'object' ? (logoField.url ?? undefined) : undefined;
}

console.log(getLogoUrl(teamWithLogo));
// Output: /media/leafs.png
console.log(getLogoUrl(teamWithId));
// Output: undefined
console.log(getLogoUrl(teamNoLogo));
// Output: undefined
console.log(getLogoUrl({ ...teamWithLogo, logo: brokenLogo }));
// Output: undefined

// (Above, `?? undefined` turns null into undefined, so the result type is string | undefined.)
// 3. THE SAME NARROWING WORKS FOR ANY RELATIONSHIP FIELD
const page: Page = { id: 'p1', title: 'Home', slug: 'home', team: teamWithLogo, ...stamp };
const teamName = page.team && typeof page.team === 'object' ? page.team.name : 'unknown team';
console.log(teamName);
// Output: Leafs
