// EXERCISE: Summary of Destructuring and Spread
// Solve the TODOs below. Run with: node 07-destructuring-and-spread/summary-of-destructuring-and-spread/exercise.js

const apiResponse = {
  status: 200,
  data: {
    employees: [
      { id: 1, name: 'Ana', manager: { name: 'Zed' } },
      { id: 2, name: 'Ben' },
    ],
  },
};

// TODO 1: In one line, get the first employee's name (as firstName)
// and that employee's manager name (as managerName). Print them.
// Expected output: Ana Zed

// TODO 2: Write describe({ id, name, manager }) that returns
// `${id}: ${name} (manager: ${manager?.name ?? 'none'})`.
// Call it for every employee with forEach and print each result.
// Expected output:
// 1: Ana (manager: Zed)
// 2: Ben (manager: none)

// TODO 3: Copy the SECOND employee with an added role: 'lead' (do not change the original).
// Print the copy and the original's role.
// Expected output: { id: 2, name: 'Ben', role: 'lead' } undefined
