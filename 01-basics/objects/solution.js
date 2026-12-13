// SOLUTION: Objects

// SOLUTION 1: Create and print a book object
const book = {
  title: 'JavaScript Basics',
  author: 'John Doe',
  pages: 300,
  isAvailable: true
};
console.log(book);
// Output: { title: 'JavaScript Basics', author: 'John Doe', pages: 300, isAvailable: true }

// SOLUTION 2: Access each property with dot notation
console.log(book.title);
console.log(book.author);
console.log(book.pages);
console.log(book.isAvailable);
// Output: JavaScript Basics
// Output: John Doe
// Output: 300
// Output: true

// SOLUTION 3: Modify and add properties
book.author = 'Jane Smith';
book.year = 2024;
console.log(book);
// Output: { title: 'JavaScript Basics', author: 'Jane Smith', pages: 300, isAvailable: true, year: 2024 }

// SOLUTION 4: Use bracket notation with dynamic key
const key = 'title';
console.log(book[key]);
// Output: JavaScript Basics
