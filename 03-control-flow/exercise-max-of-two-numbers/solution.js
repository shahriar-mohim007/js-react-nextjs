// SOLUTION: Max of two numbers

// SOLUTION 1: maxNum with a ternary
function maxNum(num1, num2) {
  return num1 >= num2 ? num1 : num2;
}
console.log(maxNum(2, 1));
console.log(maxNum(3, 7));
console.log(maxNum(5, 5));
// Output:
// 2
// 7
// 5

// SOLUTION 2: minNum with if / else
function minNum(num1, num2) {
  if (num1 <= num2) {
    return num1;
  } else {
    return num2;
  }
}
console.log(minNum(2, 1));
console.log(minNum(-3, 4));
// Output:
// 1
// -3

// SOLUTION 3: maxOfThree reusing maxNum
function maxOfThree(a, b, c) {
  return maxNum(maxNum(a, b), c);
}
console.log(maxOfThree(1, 9, 4));
// Output: 9
