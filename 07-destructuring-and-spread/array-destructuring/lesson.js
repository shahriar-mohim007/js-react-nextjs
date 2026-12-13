// Topic: Array destructuring - unpack array items into variables by position

const colors = ['red', 'green', 'blue'];

// 1. BASIC: FIRST VARIABLE GETS INDEX 0, SECOND GETS INDEX 1
const [first, second] = colors;
console.log(first, second);
// Output: red green

// 2. SKIP ITEMS WITH EMPTY COMMA SLOTS
const [, , third] = colors;
console.log(third);
// Output: blue

// 3. SWAP TWO VARIABLES (NO TEMP VARIABLE NEEDED)
let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b);
// Output: 2 1

// 4. REST: FIRST ITEM, THEN EVERYTHING ELSE IN A NEW ARRAY
const numbers = [5, 4, 3, 2, 1];
const [head, ...others] = numbers;
console.log(head, others);
// Output: 5 [ 4, 3, 2, 1 ]

// React link: const [count, setCount] = useState(0) is array destructuring.
