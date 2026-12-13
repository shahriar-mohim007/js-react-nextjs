// EXERCISE: Event delegation
// Solve the TODOs below. Open exercise.html in a browser and check the page + Console.

const out = document.getElementById('out');
const list = document.getElementById('list');
const addBtn = document.getElementById('add');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1: Add ONE click listener on #list (not on each li).
// Inside it, use event.target.closest('li') and return early if there is no li.
// If the clicked element has the class "delete", remove the li.
// Otherwise toggle the class "done" on the li.
// Expected result: clicking a task name crosses it out; clicking x removes the row

// TODO 2: When #add is clicked, append a new <li> like the others
// (a <span> with the text "New task" and a <button class="delete">x</button>)
// Expected result: new rows appear AND work (toggle / delete) without adding more listeners

// TODO 3 (extra): Use show() to print the tag name of whatever was clicked, inside the TODO 1 listener
// Expected result: the page lists "SPAN" or "BUTTON" for each click
