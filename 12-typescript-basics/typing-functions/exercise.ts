// EXERCISE: Typing functions
// Solve the TODOs below. Run with: node 12-typescript-basics/typing-functions/exercise.ts

// TODO 1: Add parameter types (number) and a return type (number) to 'maxNum'
// Expected output:
// 2
function maxNum(num1: any, num2: any) {
  return num1 >= num2 ? num1 : num2;
}
console.log(maxNum(2, 1));

// TODO 2: Write 'interest(principal: number, rate: number = 3.5, years: number = 5): number'
// Formula: principal * rate / 100 * years. Print interest(10000) and interest(10000, 4, 10)
// Expected output:
// 1750
// 4000

// TODO 3: Write 'applyTwice(n: number, fn: (n: number) => number): number' that returns fn(fn(n)).
// Print applyTwice(3, x => x * 2)
// Expected output:
// 12
