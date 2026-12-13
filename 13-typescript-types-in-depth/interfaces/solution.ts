// SOLUTION: Interfaces

interface Employee {
  id: number;
  name: string;
}

// SOLUTION 1
interface Manager extends Employee {
  reports: number;
}
const boss: Manager = { id: 1, name: 'Alice', reports: 4 };
console.log(boss.reports);
// Output: 4

// SOLUTION 2
interface Bet {
  team: string;
}
interface Bet {
  price: number;
}
const bet: Bet = { team: 'Lions', price: 1.9 };
console.log(bet);
// Output: { team: 'Lions', price: 1.9 }

// SOLUTION 3 (extra)
type EmployeeType = {
  id: number;
  name: string;
};
const bob: EmployeeType = { id: 2, name: 'Bob' };
console.log(bob);
// Output: { id: 2, name: 'Bob' }
