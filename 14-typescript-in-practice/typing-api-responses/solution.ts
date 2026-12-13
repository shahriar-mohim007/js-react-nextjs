// SOLUTION: Typing API responses

type ApiResponse<T> = { success: boolean; data: T; message: string };
type Player = { id: number; name: string; goals: number };

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function fakeGetPlayers(): Promise<ApiResponse<Player[]>> {
  await wait(5);
  return {
    success: true,
    data: [{ id: 1, name: 'Ana', goals: 4 }, { id: 2, name: 'Ben', goals: 9 }],
    message: 'OK',
  };
}

// TODO 1
async function fakeGetTopScorer(): Promise<ApiResponse<Player | null>> {
  const response = await fakeGetPlayers();
  const top = response.data.find((player) => player.goals > 5) ?? null;
  return { success: top !== null, data: top, message: top ? 'OK' : 'None' };
}

// TODO 2
function isPlayer(value: unknown): value is Player {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'number' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'goals' in value &&
    typeof value.goals === 'number'
  );
}

// TODO 3
function parsePlayer(raw: string): Player | null {
  const parsed: unknown = JSON.parse(raw);
  return isPlayer(parsed) ? parsed : null;
}

async function main() {
  const top = await fakeGetTopScorer();
  console.log(top.data?.name);
  // Output: Ben

  console.log(isPlayer({ id: 1, name: 'Ana', goals: 4 }), isPlayer({ id: 1 }));
  // Output: true false

  console.log(parsePlayer('{"id":3,"name":"Cara","goals":2}')?.name, parsePlayer('{"x":1}'));
  // Output: Cara null
}
main();
