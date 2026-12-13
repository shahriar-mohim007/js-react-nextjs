// SOLUTION: Reading compiler errors

function triple(n: number): number {
  return n * 3;
}
console.log(triple(2));
// Output: 6

type Team = { name: string };
const maybe: Team | undefined = [{ name: 'Leafs' }].find((team) => team.name === 'Leafs');
console.log(maybe?.name);
// Output: Leafs

// TODO 1: argument of type 'string' is not assignable to parameter of type 'number'
// @ts-expect-error TS2345
triple('x');
const answer1 = 'TS2345';

// TODO 2: 'maybe' is possibly 'undefined'
// @ts-expect-error TS18048
console.log(maybe.name);
// Output: Leafs
const answer2 = 'TS18048';

// TODO 3: property 'city' does not exist on type 'Team'
// @ts-expect-error TS2339
console.log(maybe?.city);
// Output: undefined
const answer3 = 'TS2339';

console.log(answer1, answer2, answer3);
// Output: TS2345 TS18048 TS2339
