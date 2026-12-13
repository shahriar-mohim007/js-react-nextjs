// Topic: Intro to Operators - what operators are and the main kinds

// An operator works on values (operands) and produces a new value.
// Overview table:
// | Kind       | Operators              | Example     | Result |
// |------------|------------------------|-------------|--------|
// | Arithmetic | + - * / % ** ++ --     | 10 + 5      | 15     |
// | Assignment | = += -= *=             | x += 2      | x + 2  |
// | Comparison | > >= < <=              | 10 > 2      | true   |
// | Equality   | === !==                | 1 === 1     | true   |
// | Ternary    | cond ? a : b           | true ? 1 : 2| 1      |
// | Logical    | && || !                | true && false | false |

// 1. ARITHMETIC: does maths
const sum = 10 + 5;
console.log(sum);
// Output: 15

// 2. COMPARISON: answers true or false
console.log(10 > 2);
// Output: true

// 3. LOGICAL: combines true/false values
console.log(true && false);
// Output: false

// 4. TERNARY: picks one of two values
console.log(10 > 2 ? 'big' : 'small');
// Output: big
