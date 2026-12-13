// SOLUTION: Summary of the DOM - a tiny color list

const out = document.getElementById('out');
const form = document.getElementById('color-form');
const input = document.getElementById('color-input');
const count = document.getElementById('count');
const colors = document.getElementById('colors');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

function updateCount() {
  if (count && colors) count.textContent = colors.children.length + ' colors';
}

// TODO 1 and TODO 2
if (form && input && colors) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim();
    if (text === '') return;
    const li = document.createElement('li');
    li.textContent = text;
    li.style.color = text;
    colors.append(li);
    input.value = '';
    updateCount();
    show('added ' + text);
  });
}
// Output: adding "red" shows a red item and "1 colors"

// TODO 3
if (colors) {
  colors.addEventListener('click', event => {
    const li = event.target.closest('li');
    if (!li) return;
    li.remove();
    updateCount();
  });
}
// Output: clicking an item removes it and updates the count
