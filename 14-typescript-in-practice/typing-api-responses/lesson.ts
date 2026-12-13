// Topic: Typing API responses
// A generic type is a template: ApiResponse<T> lets each call fill in its own T.

type ApiResponse<T> = { success: boolean; data: T; message: string };
type Team = { id: number; name: string };

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// Fake API (no network). Same shape a real API wrapper returns.
async function fakeGetTeams(): Promise<ApiResponse<Team[]>> {
  await wait(5);
  return { success: true, data: [{ id: 1, name: 'Leafs' }, { id: 2, name: 'Bruins' }], message: 'OK' };
}

async function fakeGetTeam(id: number): Promise<ApiResponse<Team | null>> {
  await wait(5);
  return id === 1
    ? { success: true, data: { id: 1, name: 'Leafs' }, message: 'OK' }
    : { success: false, data: null, message: 'Not found' };
}

// 3. JSON.parse RETURNS any (TypeScript switches checking OFF). Use unknown + a guard.
function isTeam(value: unknown): value is Team {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'number' &&
    'name' in value &&
    typeof value.name === 'string'
  );
}

function parseTeam(raw: string): Team | null {
  const parsed: unknown = JSON.parse(raw);
  return isTeam(parsed) ? parsed : null;
}

async function main() {
  // 1. T TELLS TypeScript WHAT data HOLDS
  const teams = await fakeGetTeams();
  console.log(teams.data.length, teams.data[0].name);
  // Output: 2 Leafs

  // @ts-expect-error data must be Team[], a string is not allowed
  const bad: ApiResponse<Team[]> = { success: true, data: 'nope', message: 'OK' };
  console.log(typeof bad.data);
  // Output: string

  // 2. data CAN BE null ON FAILURE: THE TYPE FORCES YOU TO CHECK
  const found = await fakeGetTeam(1);
  const missing = await fakeGetTeam(99);
  console.log(found.data?.name, missing.data?.name ?? 'no team', missing.message);
  // Output: Leafs no team Not found

  // 3. any HIDES TYPOS
  const loose = JSON.parse('{"id":7,"name":"Oilers"}'); // type: any
  console.log(loose.nmae); // typo, but no compile error
  // Output: undefined

  console.log(parseTeam('{"id":7,"name":"Oilers"}'));
  // Output: { id: 7, name: 'Oilers' }
  console.log(parseTeam('{"id":"7"}'));
  // Output: null
}
main();
