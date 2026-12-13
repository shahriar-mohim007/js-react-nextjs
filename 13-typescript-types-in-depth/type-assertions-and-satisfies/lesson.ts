// Topic: Type assertions and satisfies - telling TypeScript what you know

// (An assertion is you overruling the compiler. It checks nothing at runtime.)

type Dog = { name: string; age: number };
type Employee = { id: number; name: string };

// 1. as - "trust me, this is a Dog"
const parsed = JSON.parse('{"name":"Buddy","age":3}') as Dog; // JSON.parse returns any
console.log(parsed.name);
// Output: Buddy

// 2. ASSERTIONS CAN LIE - TypeScript believes you, the runtime does not care
const lie = 'hello' as unknown as number;
console.log(typeof lie);
// Output: string

// 3. NON-NULL ASSERTION ! - "this is not undefined/null"
const employees: Employee[] = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
// @ts-expect-error find may return undefined, so .name is unsafe
const unsafe = employees.find(e => e.id === 1).name;
const asserted = employees.find(e => e.id === 1)!.name; // you promise it exists
console.log(unsafe, asserted);
// Output: Alice Alice

// Safer: check instead of promising
const found = employees.find(e => e.id === 2);
console.log(found ? found.name : 'not found');
// Output: Bob

// 4. satisfies - check a value against a type WITHOUT widening it
const colors = { red: [255, 0, 0], green: '#00ff00' } satisfies Record<string, string | number[]>;
console.log(colors.red.map(n => n / 255));
// Output: [ 1, 0, 0 ]

const widened: Record<string, string | number[]> = { red: [255, 0, 0], green: '#00ff00' };
// @ts-expect-error annotation widened red to string | number[], so .map is not safe
console.log(widened.red.map(n => n / 255));
// Output: [ 1, 0, 0 ]

// satisfies also catches typos
// @ts-expect-error "hom" is not 'home' or 'away'
const odds = { hom: 1.9, away: 2.1 } satisfies Record<'home' | 'away', number>;
console.log(odds.away);
// Output: 2.1

// RULE: prefer narrowing and satisfies. Use as / ! only when you truly know more than tsc.
