// SOLUTION: What is the DOM

const out = document.getElementById('out');
const list = document.getElementById('list');
const intro = document.getElementById('intro');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1
show('Title: ' + document.title);
// Output: Title: What is the DOM - solution

// TODO 2
if (list) {
  show('List children: ' + list.children.length);
}
// Output: List children: 4

// TODO 3
if (intro) {
  intro.textContent = 'I changed the DOM!';
}
// Output: the paragraph now reads "I changed the DOM!"
