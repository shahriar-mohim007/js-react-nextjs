// Topic: Summary of the DOM - recap of select, change, style, create, listen

// RECAP TABLE
// Select:  getElementById, querySelector, querySelectorAll (NodeList -> Array.from)
// Change:  textContent (safe), innerHTML (avoid with user input), setAttribute, value
// Style:   classList.add / remove / toggle (prefer classes over style.x)
// Create:  createElement, append, remove
// Listen:  addEventListener('click' | 'input' | 'submit', fn), event.preventDefault()
// Delegate: one listener on the parent, event.target.closest(...)

const out = document.getElementById('out');
const btn = document.getElementById('btn');
const message = document.getElementById('message');
const items = document.getElementById('items');

function show(text) {
  out.textContent += text + '\n';
  console.log(text);
}

let total = 0;

// Each click uses all five skills
btn.addEventListener('click', () => {
  total++;
  const li = document.createElement('li');          // create
  li.textContent = 'Item ' + total;                 // change content
  items.append(li);                                 // add to page
  message.textContent = total + ' item(s)';         // change content
  message.classList.add('on');                      // style via class
  show('added item ' + total);
});

// Delegation: clicking any item removes it
items.addEventListener('click', event => {
  const li = event.target.closest('li');
  if (!li) return;
  li.remove();
  message.textContent = items.children.length + ' item(s)';
  show('removed ' + li.textContent);
});
// Output: each button click adds "Item N", updates the message, and logs "added item N"
// Output: clicking an item removes it and logs "removed Item N"
