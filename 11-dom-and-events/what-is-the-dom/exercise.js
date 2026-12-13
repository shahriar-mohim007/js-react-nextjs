// EXERCISE: What is the DOM
// Solve the TODOs below. Open exercise.html in a browser and check the page + Console.

const out = document.getElementById('out');
const list = document.getElementById('list');
const intro = document.getElementById('intro');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1: Use show() to print the page title (document.title)
// Expected result: the page shows "What is the DOM - exercise"

// TODO 2: Use show() to print how many children the list has
// Expected result: the page shows "4" (or text containing 4)

// TODO 3: Change the text of the #intro paragraph to "I changed the DOM!"
// Expected result: the paragraph at the top reads "I changed the DOM!"
// Then view the page source: the HTML file still has "Original text."
