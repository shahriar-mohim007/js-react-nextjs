// SOLUTION: Factory Functions

// SOLUTION 1
function getDog(name, breed, age, weightInPounds) {
  return { name, breed, age, weightInPounds };
}
console.log(getDog('Buddy', 'Golden Retriever', 3, 70).name);
// Output: Buddy

// SOLUTION 2
const marley = getDog('Marley', 'Chocolate Lab', 3, 60);
console.log(marley.weightInPounds);
// Output: 60

// SOLUTION 3 (extra)
function createCircle(radius) {
  return {
    radius,
    draw() {
      console.log('draw');
    },
  };
}
const circle = createCircle(2);
console.log(circle.radius);
circle.draw();
// Output:
// 2
// draw
