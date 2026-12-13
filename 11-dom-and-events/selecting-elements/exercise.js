// EXERCISE: Selecting elements
// Solve the TODOs below. Open exercise.html in a browser and check the page + Console.

const out = document.getElementById('out');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1: Select the #title element with getElementById and show its text
// Expected result: the page shows "Selecting elements (exercise)"

// TODO 2: Select all .item elements and show how many there are
// Expected result: the page shows 3

// TODO 3: Turn the .item elements into an array of their texts (Array.from + map) and show it joined with ", "
// Expected result: the page shows "Red, Green, Blue"

// TODO 4 (extra): Use querySelector('.missing') and show whether it is null
// Expected result: the page shows "true"
