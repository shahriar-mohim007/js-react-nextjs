// Topic: Sorting arrays - sort, reverse, compare functions

// 1. SORT (CHANGES THE ORIGINAL ARRAY)
const characters = ['c', 'd', 'b', 'a'];
characters.sort();
console.log(characters);
// Output: [ 'a', 'b', 'c', 'd' ]

// 2. REVERSE
characters.reverse();
console.log(characters);
// Output: [ 'd', 'c', 'b', 'a' ]

// 3. PITFALL: SORT() TURNS NUMBERS INTO STRINGS FIRST
// "10" comes before "9" because "1" comes before "9"
console.log([10, 9, 1, 100].sort());
// Output: [ 1, 10, 100, 9 ]

// FIX: pass a compare function (negative = a first, positive = b first)
console.log([10, 9, 1, 100].sort((a, b) => a - b));
// Output: [ 1, 9, 10, 100 ]

// 4. SORTING OBJECTS
const employees = [{ id: 1, name: 'Nina' }, { id: 2, name: 'Ali' }];
employees.sort((a, b) => a.name.localeCompare(b.name));
console.log(employees);
// Output: [ { id: 2, name: 'Ali' }, { id: 1, name: 'Nina' } ]
