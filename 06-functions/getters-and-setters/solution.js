// SOLUTION: Getters and setters

// SOLUTION 1 and 2: getter + setter
const person = {
  first: 'Ada',
  last: 'Lovelace',
  get fullName() {
    return `${this.first} ${this.last}`;
  },
  set fullName(value) {
    const parts = value.split(' ');
    this.first = parts[0];
    this.last = parts[1];
  },
};
console.log(person.fullName);
// Output: Ada Lovelace

person.fullName = 'Grace Hopper';
console.log(person.first);
console.log(person.fullName);
// Output:
// Grace
// Grace Hopper

// SOLUTION 3 (extra): read-only getter
const rectangle = {
  width: 4,
  height: 5,
  get area() {
    return this.width * this.height;
  },
};
console.log(rectangle.area);
// Output: 20
