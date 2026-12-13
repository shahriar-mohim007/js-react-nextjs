// Topic: Summary of control flow: one-page recap of conditions and loops

// 1. CONDITIONS
// if / else if / else: pick a branch from a condition
const score = 85;
if (score >= 90) console.log('A');
else if (score >= 80) console.log('B');
else console.log('C');
// Output: B

// switch: pick a branch from an exact value (do not forget break)
switch ('guest') {
  case 'admin':
    console.log('Full access');
    break;
  default:
    console.log('Limited access');
}
// Output: Limited access

// 2. LOOPS
// for: known number of rounds | while: check first | do-while: runs at least once
for (let i = 1; i <= 3; i++) console.log('for', i);
let w = 1;
while (w <= 2) { console.log('while', w); w++; }
let d = 5;
do { console.log('do-while', d); d++; } while (d < 3);
// Output:
// for 1
// for 2
// for 3
// while 1
// while 2
// do-while 5

// 3. LOOPING OVER DATA
// for-in: keys of an object | for-of: values of an array
const dog = { name: 'Marley', age: 3 };
for (const key in dog) console.log(key, dog[key]);
for (const n of [5, 4]) console.log(n);
// Output:
// name Marley
// age 3
// 5
// 4

// 4. BREAK AND CONTINUE
for (let i = 1; i <= 5; i++) {
  if (i === 2) continue; // skip this round
  if (i === 4) break; // leave the loop
  console.log(i);
}
// Output:
// 1
// 3

// Remember: change the loop variable or the loop never ends.
