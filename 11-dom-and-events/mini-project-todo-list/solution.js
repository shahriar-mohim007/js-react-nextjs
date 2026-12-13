// SOLUTION: Todo list with a "Clear completed" button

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

// TODO 1
if (clearBtn) {
  clearBtn.addEventListener('click', () => {
    todos = todos.filter(todo => !todo.done);
    render();
  });
}
// Output: completed todos disappear; unfinished ones stay
