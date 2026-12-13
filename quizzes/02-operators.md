# Module 2 — Operators Quiz

## Intro to Operators

**Q1.** What does `10 > 2` produce?
- a) 12
- b) true
- c) "true"

<details><summary>Answer</summary>b — comparison operators return a boolean.</details>

**Q2.** Which kind of operator is `&&`?
- a) Arithmetic
- b) Comparison
- c) Logical

<details><summary>Answer</summary>c — `&&` combines true/false values.</details>

**Q3.** Spot the bug: `const total = 5 +;`
- a) Missing the second operand
- b) `const` cannot hold numbers
- c) `+` only works on strings

<details><summary>Answer</summary>a — a binary operator needs a value on both sides.</details>

## Arithmetic Operators

**Q1.** What does `17 % 5` return?
- a) 3
- b) 2
- c) 3.4

<details><summary>Answer</summary>b — `%` gives the remainder (17 = 3 × 5 + 2).</details>

**Q2.** What does this print?
```js
let x = 5;
console.log(x++);
console.log(x);
```
- a) 5 then 6
- b) 6 then 6
- c) 6 then 7

<details><summary>Answer</summary>a — postfix `x++` returns the old value, then adds 1.</details>

**Q3.** Which is correct for "2 to the power of 3"?
- a) `2 ^ 3`
- b) `2 ** 3`
- c) `2 * 3`

<details><summary>Answer</summary>b — `**` is the exponent operator; `^` is bitwise XOR.</details>

## Assignment Operator

**Q1.** What does this print?
```js
let n = 10;
n += 5;
console.log(n);
```
- a) 5
- b) 10
- c) 15

<details><summary>Answer</summary>c — `n += 5` means `n = n + 5`.</details>

**Q2.** Spot the bug:
```js
const score = 1;
score += 1;
```
- a) `+=` is not valid
- b) `const` cannot be reassigned
- c) `score` must be a string

<details><summary>Answer</summary>b — use `let` when the value changes.</details>

**Q3.** What does this print?
```js
let s = 'Hi';
s += ' there';
console.log(s);
```
- a) Hi there
- b) Hithere
- c) NaN

<details><summary>Answer</summary>a — `+=` joins strings.</details>

## Comparison Operators

**Q1.** What does `'10' < '9'` return?
- a) true
- b) false
- c) An error

<details><summary>Answer</summary>a — two strings are compared as text, and '1' comes before '9'.</details>

**Q2.** What does `5 >= 5` return?
- a) true
- b) false
- c) undefined

<details><summary>Answer</summary>a — `>=` is true when the values are equal or greater.</details>

**Q3.** Which is true?
- a) `'Z' < 'a'`
- b) `'a' < 'Z'`
- c) Both

<details><summary>Answer</summary>a — uppercase letters sort before lowercase ones.</details>

## Equality Operators

**Q1.** What does `1 === '1'` return?
- a) true
- b) false
- c) An error

<details><summary>Answer</summary>b — `===` also checks the type.</details>

**Q2.** What does `0 == false` return?
- a) true
- b) false
- c) undefined

<details><summary>Answer</summary>a — `==` converts types first (coercion), so 0 and false match.</details>

**Q3.** Which should you use in real code?
- a) `==`
- b) `===`
- c) `=`

<details><summary>Answer</summary>b — strict equality avoids surprise type conversion.</details>

## The Ternary Operator

**Q1.** What does this print?
```js
const age = 16;
console.log(age >= 18 ? 'Adult' : 'Minor');
```
- a) Adult
- b) Minor
- c) true

<details><summary>Answer</summary>b — the condition is false, so the second value is used.</details>

**Q2.** Which is the correct ternary syntax?
- a) `condition ? a : b`
- b) `condition : a ? b`
- c) `condition ? a ; b`

<details><summary>Answer</summary>a — the `?` comes first, then the `:`.</details>

**Q3.** Spot the bug: `const label = score > 50 ? 'pass';`
- a) `score` is misspelled
- b) The `: else` part is missing
- c) `>` is not allowed

<details><summary>Answer</summary>b — a ternary always needs both values.</details>

## Logical Operators

**Q1.** What does `true && false` return?
- a) true
- b) false
- c) undefined

<details><summary>Answer</summary>b — `&&` needs both sides to be true.</details>

**Q2.** What does `!(5 > 3)` return?
- a) true
- b) false
- c) 5

<details><summary>Answer</summary>b — `5 > 3` is true, and `!` flips it.</details>

**Q3.** Which expression is true when at least one condition is true?
- a) `a && b`
- b) `a || b`
- c) `!a`

<details><summary>Answer</summary>b — `||` means "or".</details>

## Logical Operators with Non-booleans

**Q1.** What does `'' || 'Guest'` return?
- a) ''
- b) true
- c) 'Guest'

<details><summary>Answer</summary>c — `''` is falsy, so `||` moves on to the next value.</details>

**Q2.** Which value is truthy?
- a) `0`
- b) `[]`
- c) `NaN`

<details><summary>Answer</summary>b — an empty array is truthy; 0 and NaN are falsy.</details>

**Q3.** What does `null && 'x'` return?
- a) null
- b) 'x'
- c) false

<details><summary>Answer</summary>a — `&&` stops at the first falsy value and returns it.</details>

## Operator Precedence

**Q1.** What does `2 + 3 * 4` return?
- a) 20
- b) 14
- c) 24

<details><summary>Answer</summary>b — `*` runs before `+`.</details>

**Q2.** What does `(2 + 3) * 4` return?
- a) 20
- b) 14
- c) 24

<details><summary>Answer</summary>a — parentheses run first.</details>

**Q3.** What does `true || false && false` return?
- a) true
- b) false
- c) undefined

<details><summary>Answer</summary>a — `&&` runs first (false), then `true || false` is true.</details>

## Summary of Operators

**Q1.** Which operator set includes `+=`?
- a) Assignment
- b) Comparison
- c) Logical

<details><summary>Answer</summary>a — it adds and assigns in one step.</details>

**Q2.** What does `'a' && 'b'` return?
- a) 'a'
- b) 'b'
- c) true

<details><summary>Answer</summary>b — both are truthy, so `&&` returns the last value.</details>

**Q3.** Which is a falsy value?
- a) `'0'`
- b) `{}`
- c) `''`

<details><summary>Answer</summary>c — the empty string is falsy; the string '0' is truthy.</details>
