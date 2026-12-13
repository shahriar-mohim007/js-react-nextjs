// Topic: String methods - search, change and split text

const text = 'Hello, Buddy';

// 1. LENGTH AND SEARCHING
console.log(text.length);
console.log(text.includes('Buddy'), text.startsWith('Hello'), text.indexOf('Buddy'));
// Output:
// 12
// true true 7

// 2. CHANGING TEXT (strings are never changed in place, a new one is returned)
console.log(text.replace('Buddy', 'Marley'));
console.log(text.toUpperCase());
console.log(text); // original is untouched
// Output:
// Hello, Marley
// HELLO, BUDDY
// Hello, Buddy

// 3. TRIM AND SPLIT
console.log('  hi  '.trim() + '!');
console.log(JSON.stringify('a,b,c'.split(',')));
// Output:
// hi!
// ["a","b","c"]

// 4. ESCAPE CHARACTERS
console.log('It\'s a dog');
console.log('Line 1\nLine 2');
// Output:
// It's a dog
// Line 1
// Line 2
