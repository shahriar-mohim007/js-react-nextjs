// Topic: Adding elements - push, unshift, splice

// 1. PUSH ADDS TO THE END
const numbers = [3, 4];
numbers.push(5);
console.log(numbers);
// Output: [ 3, 4, 5 ]

// 2. UNSHIFT ADDS TO THE START
numbers.unshift(2);
console.log(numbers);
// Output: [ 2, 3, 4, 5 ]

// 3. SPLICE ADDS IN THE MIDDLE
// splice(startIndex, deleteCount, ...itemsToAdd)
// deleteCount 0 = remove nothing, only insert
numbers.splice(2, 0, 'a', 'b');
console.log(numbers);
// Output: [ 2, 3, 'a', 'b', 4, 5 ]

// 4. PUSH RETURNS THE NEW LENGTH
const letters = ['x'];
console.log(letters.push('y', 'z'));
// Output: 3
