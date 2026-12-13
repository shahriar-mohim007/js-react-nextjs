// Topic: Arrays and tuples - a list of one type, or a fixed list of mixed types

// 1. TWO WAYS TO WRITE "ARRAY OF X"
const numbers: number[] = [5, 4, 3, 2, 1];
const names: Array<string> = ['Rex', 'Marley']; // same thing, generic style
console.log(numbers, names);
// Output: [ 5, 4, 3, 2, 1 ] [ 'Rex', 'Marley' ]

const employees: { id: number; name: string }[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];
console.log(employees.map(e => e.name));
// Output: [ 'Alice', 'Bob' ]

// 2. THE TYPE STOPS WRONG ITEMS
const scores: number[] = [1, 2];
// @ts-expect-error only numbers allowed
scores.push('three');
console.log(scores.length);
// Output: 3

// 3. readonly: LOOK BUT DON'T CHANGE
const frozen: readonly number[] = [1, 2, 3];
console.log(frozen);
// Output: [ 1, 2, 3 ]
// @ts-expect-error readonly arrays have no push
frozen.push(4);
console.log(frozen.length);
// Output: 4
// tsc blocked it, but the line still ran: readonly is only a compile-time rule.

// 4. TUPLES: FIXED LENGTH, EACH POSITION HAS ITS OWN TYPE
const entry: [string, number] = ['Rex', 3];
const [dogName, age] = entry; // destructuring keeps the types
console.log(dogName, age);
// Output: Rex 3
// @ts-expect-error a [string, number] tuple has no third item
console.log(entry[2]);
// Output: undefined
