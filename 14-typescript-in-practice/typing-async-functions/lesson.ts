// Topic: Typing async functions
// Promise<T> means "a promise that will give you a T". await unwraps it.

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// 1. async FUNCTIONS: WRITE THE RETURN TYPE AS Promise<T>
async function getScore(id: number): Promise<number> {
  await wait(5);
  if (id < 0) {
    throw new Error('Bad id: ' + id);
  }
  return id * 10; // a plain number, TypeScript wraps it in a Promise
}

// A non-async function can return a promise too.
function getName(id: number): Promise<string> {
  return wait(5).then(() => 'Team ' + id);
}

// 3. WHAT CAN BE THROWN? ANYTHING. SO THE CATCH VALUE IS unknown.
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message; // narrowed to Error here
  }
  return 'Unknown error: ' + String(error);
}

function unsafeMessage(error: unknown): string {
  // @ts-expect-error unknown has no .message until you narrow it
  return error.message;
}

async function main() {
  // 1. await GIVES YOU THE T
  const score = await getScore(4); // number, not Promise<number>
  console.log(score + 1);
  // Output: 41

  // 2. Promise.all KEEPS EACH TYPE, IN ORDER
  const [points, name] = await Promise.all([getScore(2), getName(2)]);
  console.log(points, name.toUpperCase());
  // Output: 20 TEAM 2

  // 3. catch (error: unknown) + instanceof
  try {
    await getScore(-1);
  } catch (error: unknown) {
    console.log(getErrorMessage(error));
    // Output: Bad id: -1
  }

  try {
    throw 'just a string'; // legal in JavaScript
  } catch (error: unknown) {
    console.log(getErrorMessage(error));
    // Output: Unknown error: just a string
  }

  console.log(unsafeMessage(new Error('works at runtime')));
  // Output: works at runtime
}
main();
