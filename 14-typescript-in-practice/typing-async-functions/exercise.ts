// EXERCISE: Typing async functions
// Solve the TODOs below. Run with: node 14-typescript-in-practice/typing-async-functions/exercise.ts

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

type Team = { id: number; name: string };
const teams: Team[] = [{ id: 1, name: 'Leafs' }, { id: 2, name: 'Bruins' }];

// TODO 1: add the return type Promise<Team> and throw new Error('Team 9 not found')
// style error (use the id) when no team matches. Hint: find() may return undefined.
async function loadTeam(id: number) {
  await wait(5);
  const team = teams.find((item) => item.id === id);
  return team as Team;
}

// TODO 2: write getErrorMessage(error: unknown): string
// Error instance -> its message. Anything else -> 'Unknown error'.
function getErrorMessage(error: unknown): string {
  return ''; // replace
}

// TODO 3: loadTeamName(id) returns Promise<string>: the team name, or the error message
// if loading fails. Use try/catch with `catch (error: unknown)` and getErrorMessage.
async function loadTeamName(id: number): Promise<string> {
  const team = await loadTeam(id);
  return team?.name ?? 'TODO'; // replace with try/catch (the starter hides a crash with ?.)
}

async function main() {
  console.log(await loadTeamName(2));
  // Expected output: Bruins

  console.log(await loadTeamName(9));
  // Expected output: Team 9 not found

  console.log(getErrorMessage('boom'));
  // Expected output: Unknown error
}
main();
