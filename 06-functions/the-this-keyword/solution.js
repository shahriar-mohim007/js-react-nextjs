// SOLUTION: The this keyword

// SOLUTION 1: Method using 'this'
const course = {
  name: 'JavaScript for beginners',
  duration: '3 hours',
  details() {
    return `${this.name} is ${this.duration}`;
  },
};
console.log(course.details());
// Output: JavaScript for beginners is 3 hours

// SOLUTION 2: Constructor function
function Dog(name) {
  this.name = name;
}
const marley = new Dog('Marley');
console.log(marley.name);
// Output: Marley

// SOLUTION 3 (extra): Arrow function keeps 'this' from show()
const team = {
  label: 'Team',
  show() {
    [1, 2].forEach((n) => {
      console.log(`${this.label} ${n}`);
    });
  },
};
team.show();
// Output:
// Team 1
// Team 2
