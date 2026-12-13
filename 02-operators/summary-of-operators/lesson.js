// Topic: Summary of Operators - one-page recap

// 1. ARITHMETIC: + - * / % ** ++ --
console.log(7 % 3, 2 ** 4);
// Output: 1 16

// 2. ASSIGNMENT: = += -= *=
let total = 10;
total += 5;
console.log(total);
// Output: 15

// 3. COMPARISON: > >= < <=
console.log(3 >= 3, 'a' < 'b');
// Output: true true

// 4. EQUALITY: always === and !==  (1 == '1' is true, 1 === '1' is false)
console.log(1 === '1', 1 !== '1');
// Output: false true

// 5. TERNARY: condition ? a : b
console.log(total > 10 ? 'high' : 'low');
// Output: high

// 6. LOGICAL: && || !
console.log(true && !false, false || true);
// Output: true true

// 7. NON-BOOLEANS: falsy = undefined, null, 0, '', NaN, false
console.log('' || 'default', 'a' && 'b');
// Output: default b

// 8. PRECEDENCE: * before +, && before ||, () first
console.log(1 + 2 * 3, (1 + 2) * 3);
// Output: 7 9
