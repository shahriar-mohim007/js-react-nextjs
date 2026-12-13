// SOLUTION: Summary - Bring It All Together

// SOLUTION 1: Complete student object
const student = {
  name: 'Alice',
  id: 12345,
  gpa: 3.8,
  enrolled: true,
  courses: ['Math', 'Physics', 'Chemistry'],
  getInfo: function() {
    return this.name + ' has GPA ' + this.gpa;
  }
};
console.log(student);
console.log(student.getInfo());
// Output: Full student object
// Output: Alice has GPA 3.8

// SOLUTION 2: Update function
function updateGPA(student, newGPA) {
  student.gpa = newGPA;
  return student;
}
updateGPA(student, 3.9);
console.log('Updated:', student.gpa);
// Output: Updated: 3.9

// SOLUTION 3: Array of students and loop
const students = [
  { name: 'Alice', gpa: 3.8 },
  { name: 'Bob', gpa: 3.6 },
  { name: 'Charlie', gpa: 3.9 }
];

function listStudents(students) {
  for (let i = 0; i < students.length; i++) {
    console.log(students[i].name);
  }
}
listStudents(students);
// Output: Alice
// Output: Bob
// Output: Charlie

// SOLUTION 4: Add course function
function addCourse(student, courseName) {
  student.courses.push(courseName);
  return student;
}
const updatedStudent = addCourse(student, 'Biology');
console.log('Updated courses:', updatedStudent.courses);
// Output: Updated courses: [ 'Math', 'Physics', 'Chemistry', 'Biology' ]
