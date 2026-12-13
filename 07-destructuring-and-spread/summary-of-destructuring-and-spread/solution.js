// SOLUTION: Summary of Destructuring and Spread

const apiResponse = {
  status: 200,
  data: {
    employees: [
      { id: 1, name: 'Ana', manager: { name: 'Zed' } },
      { id: 2, name: 'Ben' },
    ],
  },
};

// SOLUTION 1
const { data: { employees: [{ name: firstName, manager: { name: managerName } }] } } = apiResponse;
console.log(firstName, managerName);
// Output: Ana Zed

// SOLUTION 2
function describe({ id, name, manager }) {
  return `${id}: ${name} (manager: ${manager?.name ?? 'none'})`;
}
apiResponse.data.employees.forEach((employee) => console.log(describe(employee)));
// Output:
// 1: Ana (manager: Zed)
// 2: Ben (manager: none)

// SOLUTION 3
const [, second] = apiResponse.data.employees;
const promoted = { ...second, role: 'lead' };
console.log(promoted, second.role);
// Output: { id: 2, name: 'Ben', role: 'lead' } undefined
