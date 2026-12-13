// Topic: Mini project - todo list (add, toggle done, delete)
// Pattern: keep data in an array, then render() redraws the list from it.
// This is the idea React automates for you.

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

let todos = [];
let nextId = 1;

// Redraw the whole list from the todos array
function render() {
  list.textContent = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.dataset.id = todo.id;
    if (todo.done) li.classList.add('done');

    const label = document.createElement('span');
    label.textContent = todo.text; // textContent: safe for user input

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'Delete';

    li.append(label, ' ', del);
    list.append(li);
  });
  console.log(todos);
}

// ADD: submit event
form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === '') return;
  todos.push({ id: nextId, text: text, done: false });
  nextId++;
  input.value = '';
  render();
});

// TOGGLE + DELETE: one delegated listener on the list
list.addEventListener('click', event => {
  const li = event.target.closest('li');
  if (!li) return;
  const id = Number(li.dataset.id);

  if (event.target.classList.contains('delete')) {
    todos = todos.filter(todo => todo.id !== id);
  } else {
    const todo = todos.find(item => item.id === id);
    todo.done = !todo.done;
  }
  render();
});

render();
// Output: type a todo and press Add: it appears in the list.
// Output: click its text to cross it out (click again to undo); click Delete to remove it.
// Output: the console prints the todos array after every change.
