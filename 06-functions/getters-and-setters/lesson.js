// Topic: Getters and setters

// 1. A METHOD THAT USES 'this'
const course = {
  name: 'JavaScript for beginners',
  duration: '3 hours',
  details() {
    return `${this.name} is ${this.duration}`;
  },
};
console.log(course.details());
// Output: JavaScript for beginners is 3 hours

// 2. GETTER: read it like a property, no parentheses
const courseWithGetter = {
  name: 'JavaScript for beginners',
  duration: '3 hours',
  get details() {
    return `${this.name} is ${this.duration}`;
  },
};
console.log(courseWithGetter.details);
// Output: JavaScript for beginners is 3 hours

// 3. SETTER: runs when you assign to the property
const courseWithSetter = {
  name: 'JavaScript for beginners',
  duration: '3 hours',
  get details() {
    return `${this.name} is ${this.duration}`;
  },
  set details(value) {
    const parts = value.split(' is ');
    this.name = parts[0];
    this.duration = parts[1];
  },
};
courseWithSetter.details = 'Node basics is 2 hours';
console.log(courseWithSetter.name);
console.log(courseWithSetter.details);
// Output: Node basics
// Output: Node basics is 2 hours
