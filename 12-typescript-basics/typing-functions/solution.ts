// SOLUTION: Typing functions

// TODO 1
function maxNum(num1: number, num2: number): number {
  return num1 >= num2 ? num1 : num2;
}
console.log(maxNum(2, 1));
// Output: 2

// TODO 2
function interest(principal: number, rate: number = 3.5, years: number = 5): number {
  return principal * rate / 100 * years;
}
console.log(interest(10000));
console.log(interest(10000, 4, 10));
// Output:
// 1750
// 4000

// TODO 3
function applyTwice(n: number, fn: (n: number) => number): number {
  return fn(fn(n));
}
console.log(applyTwice(3, x => x * 2));
// Output: 12
