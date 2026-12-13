// SOLUTION: Creating and removing elements

const out = document.getElementById('out');
const fruits = document.getElementById('fruits');
const colors = document.getElementById('colors');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1
if (fruits) {
  const plum = document.createElement('li');
  plum.textContent = 'Plum';
  fruits.append(plum);
}
// Output: Apple, Banana, Plum

// TODO 2
const colorNames = ['Red', 'Green', 'Blue'];
if (colors) {
  const items = colorNames.map(color => {
    const li = document.createElement('li');
    li.textContent = color;
    return li;
  });
  colors.append(...items);
}
// Output: Red, Green, Blue

// TODO 3
if (fruits && fruits.lastElementChild) {
  fruits.lastElementChild.remove();
}
// Output: Apple, Banana

// TODO 4 (extra)
if (fruits) show(fruits.children.length);
// Output: 2
