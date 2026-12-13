// Topic: The 'this' keyword — method vs function vs constructor, and callbacks

// 1. IN A METHOD, 'this' IS THE OBJECT BEFORE THE DOT
const course = {
  name: 'JavaScript for beginners',
  duration: '3 hours',
  details() {
    return `${this.name} is ${this.duration}`;
  },
};
console.log(course.details());
// Output: JavaScript for beginners is 3 hours

// 2. IN A PLAIN FUNCTION, 'this' IS NOT YOUR OBJECT
// (global object in sloppy mode; in browsers that is 'window')
function plain() {
  return this.name;
}
console.log(plain());
// Output: undefined

// 3. IN A CONSTRUCTOR (called with 'new'), 'this' IS THE NEW OBJECT
function Course(name) {
  this.name = name;
}
console.log(new Course('Node basics').name);
// Output: Node basics

// 4. THE PITFALL: 'this' IS LOST INSIDE A NORMAL FUNCTION CALLBACK
const timer = {
  label: 'Timer',
  broken() {
    [1, 2].forEach(function (n) {
      console.log(`${this.label} ${n}`);
    });
  },
  fixed() {
    [1, 2].forEach((n) => {
      console.log(`${this.label} ${n}`); // arrow functions keep outer 'this'
    });
  },
};
timer.broken();
timer.fixed();
// Output: undefined 1
// Output: undefined 2
// Output: Timer 1
// Output: Timer 2
// Older fix: const self = this; then use self.label inside the callback.
