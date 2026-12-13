// EXERCISE: Summary of the DOM - a tiny color list
// Solve the TODOs below. Open exercise.html in a browser and check the page + Console.

const out = document.getElementById('out');
const form = document.getElementById('color-form');
const input = document.getElementById('color-input');
const count = document.getElementById('count');
const colors = document.getElementById('colors');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1: On form submit, stop the reload, read the input value (trim it), and ignore empty text.
// Otherwise create an <li> whose text is the color AND whose text color is that color
// (li.style.color = ...), append it to #colors, then clear the input.
// Expected result: typing "red" and pressing Add shows a red "red" item

// TODO 2: After each add, update #count to "N colors" (use colors.children.length)
// Expected result: after two adds the page shows "2 colors"

// TODO 3: Add ONE click listener on #colors that removes the clicked <li> (event.target.closest('li')),
// then updates #count again
// Expected result: clicking an item removes it and the count goes down
