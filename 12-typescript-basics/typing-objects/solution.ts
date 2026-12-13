// SOLUTION: Typing objects

// TODO 1
type Owner = { name: string; city: string };
type Dog = { name: string; owner: Owner };
const dog: Dog = { name: 'Rex', owner: { name: 'Sam', city: 'Dhaka' } };
console.log(dog.owner.city);
// Output: Dhaka

// TODO 2
type Course = { name: string; teacher?: { name: string } };
const course: Course = { name: 'JavaScript for beginners' };
console.log(course.teacher?.name ?? 'TBA');
// Output: TBA

// TODO 3
type Stock = { [item: string]: number };
const stock: Stock = { treats: 12, toys: 4 };
stock.bones = 7;
console.log(Object.keys(stock));
// Output: [ 'treats', 'toys', 'bones' ]
