// EXERCISE: The this keyword
// Solve the TODOs below. Run with: node 06-functions/the-this-keyword/exercise.js

// TODO 1: Create a 'course' object { name: 'JavaScript for beginners', duration: '3 hours' }
// Add a method 'details' that uses 'this' and returns "<name> is <duration>"
// Print course.details()
// Expected output: JavaScript for beginners is 3 hours

// TODO 2: Write a constructor function 'Dog(name)' that sets this.name
// Create new Dog('Marley') and print its name
// Expected output: Marley

// TODO 3 (extra): This code has a bug: 'this' is lost inside the callback.
// Fix 'show' using an arrow function so it prints "Team 1" and "Team 2"
// Expected output:
// Team 1
// Team 2
const team = {
  label: 'Team',
  show() {
    [1, 2].forEach(function (n) {
      console.log(`${this.label} ${n}`);
    });
  },
};
team.show(); // prints "undefined 1" and "undefined 2" until you fix it
