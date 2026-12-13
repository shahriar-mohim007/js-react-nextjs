// Topic: Operator Precedence - which operator runs first, and how () changes it

// Rough order, high to low: ()  **  ! ++ --  * / %  + -  > >= < <=  === !==  &&  ||  ?:  =

// 1. MULTIPLY BEFORE ADD
console.log(2 + 3 * 4);
// Output: 14

// 2. PARENTHESES WIN
console.log((2 + 3) * 4);
// Output: 20

// 3. ** RUNS RIGHT TO LEFT, - RUNS LEFT TO RIGHT
console.log(2 ** 3 ** 2); // 2 ** 9
// Output: 512
console.log(10 - 4 - 2); // (10 - 4) - 2
// Output: 4

// 4. && RUNS BEFORE ||
console.log(true || false && false);
// Output: true
console.log((true || false) && false);
// Output: false

// 5. COMPARISON RUNS AFTER ARITHMETIC
console.log(5 + 3 > 7);
// Output: true

// Tip: when unsure, add parentheses. They also help readers.
