// SOLUTION: Changing content and attributes

const out = document.getElementById('out');
const msg = document.getElementById('msg');
const box = document.getElementById('box');
const nameInput = document.getElementById('name');
const link = document.getElementById('link');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1
if (msg) msg.textContent = 'Hello DOM';
// Output: the paragraph reads "Hello DOM"

// TODO 2
if (box) box.innerHTML = '<i>italic</i>';
// Output: "italic" in italics

// TODO 3 (replaces the box content from TODO 2)
if (box) box.textContent = '<i>italic</i>';
// Output: the box shows <i>italic</i> as visible text

// TODO 4
if (link) {
  link.setAttribute('href', 'https://example.com');
  show(link.getAttribute('href'));
}
// Output: https://example.com

// TODO 5
if (nameInput) {
  nameInput.value = 'Bob';
  show(nameInput.value);
}
// Output: Bob
