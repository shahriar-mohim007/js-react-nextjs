// EXERCISE: Events basics
// Solve the TODOs below. Open exercise.html in a browser and check the page + Console.

const out = document.getElementById('out');
const btn = document.getElementById('btn');
const count = document.getElementById('count');
const nameInput = document.getElementById('name');
const mirror = document.getElementById('mirror');
const form = document.getElementById('form');
const email = document.getElementById('email');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1: When #btn is clicked, add 1 to a counter and write it into #count
// Hint: use `let clicks = 0;` and btn.addEventListener('click', ...)
// Expected result: clicking the button shows 1, 2, 3 ...

// TODO 2: When the user types in #name, copy the text into #mirror (use the 'input' event)
// Expected result: the paragraph under the box repeats what you type

// TODO 3: When #form is submitted, stop the page reload (preventDefault) and show "Sent: <email>"
// Expected result: the page shows "Sent: you@example.com" and does not reload
