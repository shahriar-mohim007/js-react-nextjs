// EXERCISE: Todo list - add a "Clear completed" button
// The todo list below already works (same as the lesson). Solve the TODO at the bottom.

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const clearBtn = document.getElementById('clear-btn');

let todos = [];
let nextId = 1;

function render() {
  list.textContent = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.dataset.id = todo.id;
    if (todo.done) li.classList.add('done');

    const label = document.createElement('span');
    label.textContent = todo.text;

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'Delete';

    li.append(label, ' ', del);
    list.append(li);
  });
  console.log(todos);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === '') return;
  todos.push({ id: nextId, text: text, done: false });
  nextId++;
  input.value = '';
  render();
});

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

// TODO 1: When #clear-btn is clicked, remove every todo that is done, then call render()
// Hint: todos = todos.filter(todo => !todo.done);
// Expected result: add 3 todos, mark 2 as done, click "Clear completed": only the 1 unfinished todo remains
if (clearBtn) {
  // clearBtn.addEventListener('click', ...) goes here
}
