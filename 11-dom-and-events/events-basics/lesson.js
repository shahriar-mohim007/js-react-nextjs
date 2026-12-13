// Topic: Events basics - addEventListener, the event object, input and submit, preventDefault

const out = document.getElementById('out');
const btn = document.getElementById('btn');
const count = document.getElementById('count');
const nameInput = document.getElementById('name');
const greeting = document.getElementById('greeting');
const form = document.getElementById('form');
const email = document.getElementById('email');

function show(text) {
  out.textContent += text + '\n';
  console.log(text);
}

// 1. CLICK: run a function every time the button is clicked
let clicks = 0;
btn.addEventListener('click', () => {
  clicks++;
  count.textContent = clicks;
});
// Output: each click raises the number next to "Clicks:"

// 2. THE EVENT OBJECT: the browser passes details to your function
btn.addEventListener('click', event => {
  show('event type: ' + event.type + ', target id: ' + event.target.id);
});
// Output: on each click: event type: click, target id: btn

// 3. INPUT: fires on every keystroke
nameInput.addEventListener('input', event => {
  greeting.textContent = 'Hello, ' + event.target.value + '!';
});
// Output: as you type "Sam", the paragraph reads "Hello, Sam!"

// 4. SUBMIT + preventDefault
// A form normally reloads the page on submit. preventDefault stops that.
form.addEventListener('submit', event => {
  event.preventDefault();
  show('submitted: ' + email.value);
});
// Output: after pressing Send: submitted: <what you typed> (page does not reload)
