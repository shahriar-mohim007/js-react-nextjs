// EXERCISE: Typing API responses
// Solve the TODOs below. Run with: node 14-typescript-in-practice/typing-api-responses/exercise.ts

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

// TODO 1: give fakeGetTopScorer the return type Promise<ApiResponse<Player | null>>
// (the starter has no annotation; add it so the compiler checks the shape)
async function fakeGetTopScorer() {
  const response = await fakeGetPlayers();
  const top = response.data.find((player) => player.goals > 5) ?? null;
  return { success: top !== null, data: top, message: top ? 'OK' : 'None' };
}

// TODO 2: write isPlayer(value: unknown): value is Player
// Check: object, not null, id is a number, name is a string, goals is a number.
function isPlayer(value: unknown): value is Player {
  return false; // replace
}

// TODO 3: parsePlayer(raw) should return a Player, or null when the JSON is not a Player.
function parsePlayer(raw: string): Player | null {
  const parsed: unknown = JSON.parse(raw);
  return null; // replace (use isPlayer on parsed)
}

async function main() {
  const top = await fakeGetTopScorer();
  console.log(top.data?.name);
  // Expected output: Ben

  console.log(isPlayer({ id: 1, name: 'Ana', goals: 4 }), isPlayer({ id: 1 }));
  // Expected output: true false

  console.log(parsePlayer('{"id":3,"name":"Cara","goals":2}')?.name, parsePlayer('{"x":1}'));
  // Expected output: Cara null
}
main();
