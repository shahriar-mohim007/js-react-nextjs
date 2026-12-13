// SOLUTION: Typing async functions

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

type Team = { id: number; name: string };
const teams: Team[] = [{ id: 1, name: 'Leafs' }, { id: 2, name: 'Bruins' }];

// TODO 1
async function loadTeam(id: number): Promise<Team> {
  await wait(5);
  const team = teams.find((item) => item.id === id);
  if (!team) {
    throw new Error('Team ' + id + ' not found');
  }
  return team; // narrowed: no longer undefined
}

// TODO 2
function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Unknown error';
}

// TODO 3
async function loadTeamName(id: number): Promise<string> {
  try {
    const team = await loadTeam(id);
    return team.name;
  } catch (error: unknown) {
    return getErrorMessage(error);
  }
}

async function main() {
  console.log(await loadTeamName(2));
  // Output: Bruins

  console.log(await loadTeamName(9));
  // Output: Team 9 not found

  console.log(getErrorMessage('boom'));
  // Output: Unknown error
}
main();
