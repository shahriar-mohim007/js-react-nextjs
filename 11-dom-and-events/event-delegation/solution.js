// SOLUTION: Event delegation

const out = document.getElementById('out');
const list = document.getElementById('list');
const addBtn = document.getElementById('add');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1 and TODO 3
if (list) {
  list.addEventListener('click', event => {
    show(event.target.tagName);
    const li = event.target.closest('li');
    if (!li) return;
    if (event.target.classList.contains('delete')) {
      li.remove();
    } else {
      li.classList.toggle('done');
    }
  });
}
// Output: clicking a name toggles line-through and shows SPAN; clicking x removes the row and shows BUTTON

// TODO 2
if (addBtn && list) {
  addBtn.addEventListener('click', () => {
    const li = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = 'New task';
    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'x';
    li.append(label, ' ', del);
    list.append(li);
  });
}
// Output: a new row appears; it toggles and deletes like the others
