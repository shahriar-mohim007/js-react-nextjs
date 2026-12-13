// SOLUTION: Selecting elements

const out = document.getElementById('out');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1
const title = document.getElementById('title');
if (title) show(title.textContent);
// Output: Selecting elements (solution)

// TODO 2
const items = document.querySelectorAll('.item');
show(items.length);
// Output: 3

// TODO 3
const texts = Array.from(items).map(item => item.textContent);
show(texts.join(', '));
// Output: Red, Green, Blue

// TODO 4 (extra)
show(document.querySelector('.missing') === null);
// Output: true
