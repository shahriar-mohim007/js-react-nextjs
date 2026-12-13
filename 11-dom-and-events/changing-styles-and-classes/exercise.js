// EXERCISE: Changing styles and classes
// Solve the TODOs below. Open exercise.html in a browser and check the page + Console.

const out = document.getElementById('out');
const title = document.getElementById('title');
const box = document.getElementById('box');
const note = document.getElementById('note');

function show(message) {
  if (out) out.textContent += message + '\n';
  console.log(message);
}

// TODO 1: Set the color of #title to "blue" using style
// Expected result: the heading turns blue

// TODO 2: Add the class "highlight" to #box
// Expected result: the box text has a yellow background and is bold

// TODO 3: Toggle the class "hidden" on #note once, then show whether it is hidden (classList.contains)
// Expected result: the note disappears and the page shows "true"

// TODO 4 (extra): Remove the class "highlight" from #box again
// Expected result: the yellow background goes away
