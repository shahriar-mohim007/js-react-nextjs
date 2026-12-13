// SOLUTION: Operator Precedence

// SOLUTION 1: * runs before +
console.log(10 + 2 * 5);
// Output: 20

// SOLUTION 2: parentheses force + first
console.log((10 + 2) * 5);
// Output: 60

// SOLUTION 3: && before ||, then parentheses
console.log(true || false && false);
console.log((true || false) && false);
// Output:
// true
// false
