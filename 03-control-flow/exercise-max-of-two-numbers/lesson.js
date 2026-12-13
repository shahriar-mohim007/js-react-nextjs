// Topic: Exercise: Max of two numbers: write maxNum(num1, num2) that returns the larger one

// THE TASK
// maxNum(2, 1) should return 2.

// 1. WITH IF / ELSE
function maxNumIf(num1, num2) {
  if (num1 >= num2) {
    return num1;
  }
  return num2;
}
console.log(maxNumIf(2, 1));
// Output: 2

// 2. WITH THE TERNARY OPERATOR (the video's solution)
// condition ? valueIfTrue : valueIfFalse
function maxNum(num1, num2) {
  return num1 >= num2 ? num1 : num2;
}
console.log(maxNum(2, 1));
console.log(maxNum(3, 7));
// Output:
// 2
// 7

// 3. EDGE CASE: EQUAL NUMBERS
// Either one is fine, they are the same value.
console.log(maxNum(5, 5));
// Output: 5
