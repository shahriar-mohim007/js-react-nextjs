// Topic: Switch-case statements: pick one branch based on a value

// 1. BASIC SWITCH WITH BREAK AND DEFAULT
// 'break' stops the switch. 'default' runs when no case matches.
const role = 'admin';
switch (role) {
  case 'admin':
    console.log('Full access');
    break;
  case 'guest':
    console.log('Read only');
    break;
  default:
    console.log('No access');
}
// Output: Full access

// 2. GROUPING CASES
// Cases stacked with no code between them share one block.
const day = 'Sat';
switch (day) {
  case 'Sat':
  case 'Sun':
    console.log('Weekend');
    break;
  default:
    console.log('Weekday');
}
// Output: Weekend

// 3. FORGETTING BREAK (FALL-THROUGH)
// Without 'break', execution keeps running into the next case.
const n = 1;
switch (n) {
  case 1:
    console.log('one');
  case 2:
    console.log('two');
    break;
  default:
    console.log('other');
}
// Output:
// one
// two
