// EXERCISE: Changing content and attributes
// Solve the TODOs below. Open exercise.html in a browser and check the page + Console.

const out = document.getElementById('out');
const msg = document.getElementById('msg');
const box = document.getElementById('box');
const nameInput = document.getElementById('name');
const link = document.getElementById('link');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1: Set the text of #msg to "Hello DOM" using textContent
// Expected result: the paragraph reads "Hello DOM"

// TODO 2: Put the string '<i>italic</i>' into #box so it shows as real italic text (innerHTML)
// Expected result: the word "italic" appears in italics

// TODO 3: Put the same string into #box again, but as safe plain text (textContent)
// Expected result: the box shows the literal text <i>italic</i> with the tags visible

// TODO 4: Set the link's href to "https://example.com" with setAttribute, then show getAttribute('href')
// Expected result: the page shows "https://example.com"

// TODO 5: Set the input's value to "Bob" and show nameInput.value
// Expected result: the input contains "Bob" and the page shows "Bob"
