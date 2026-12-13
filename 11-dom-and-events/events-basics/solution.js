// SOLUTION: Events basics

const out = document.getElementById('out');
const btn = document.getElementById('btn');
const count = document.getElementById('count');
const nameInput = document.getElementById('name');
const mirror = document.getElementById('mirror');
const form = document.getElementById('form');
const email = document.getElementById('email');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1
let clicks = 0;
if (btn && count) {
  btn.addEventListener('click', () => {
    clicks++;
    count.textContent = clicks;
  });
}
// Output: 1, 2, 3 ... on each click

// TODO 2
if (nameInput && mirror) {
  nameInput.addEventListener('input', event => {
    mirror.textContent = event.target.value;
  });
}
// Output: the paragraph repeats what you type

// TODO 3
if (form && email) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    show('Sent: ' + email.value);
  });
}
// Output: Sent: <email text> (no reload)
