// SOLUTION: Switch-case statements

// SOLUTION 1: Role access
const role = 'moderator';
switch (role) {
  case 'admin':
    console.log('Full access');
    break;
  case 'moderator':
    console.log('Can edit posts');
    break;
  case 'guest':
    console.log('Read only');
    break;
  default:
    console.log('No access');
}
// Output: Can edit posts

// SOLUTION 2: Day number
const dayNumber = 7;
switch (dayNumber) {
  case 1:
    console.log('Monday');
    break;
  case 2:
    console.log('Tuesday');
    break;
  case 3:
    console.log('Wednesday');
    break;
  default:
    console.log('Unknown day');
}
// Output: Unknown day

// SOLUTION 3: Grouped cases
const day = 'Sun';
switch (day) {
  case 'Sat':
  case 'Sun':
    console.log('Weekend');
    break;
  default:
    console.log('Weekday');
}
// Output: Weekend
