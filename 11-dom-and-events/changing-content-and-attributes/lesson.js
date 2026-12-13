// Topic: Changing content and attributes - textContent, innerHTML, setAttribute, value

const out = document.getElementById('out');
const msg = document.getElementById('msg');
const box = document.getElementById('box');
const nameInput = document.getElementById('name');
const link = document.getElementById('link');

function show(text) {
  out.textContent += text + '\n';
  console.log(text);
}

// 1. textContent - plain text (safe)
msg.textContent = 'New message';
show('msg is now: ' + msg.textContent);
// Output: msg is now: New message

// 2. innerHTML - parses the string as HTML
box.innerHTML = '<b>Bold</b> text';
// Output: the box shows "Bold" in bold, then " text"

// 3. WHY innerHTML WITH USER INPUT IS UNSAFE
// If a user types HTML or a script-running tag, innerHTML runs it (XSS attack).
const userInput = '<b>pretend the user typed this</b>';
box.innerHTML = userInput;        // UNSAFE: the tags become real elements
show('innerHTML shows tags as real: ' + (box.children.length === 1));
box.textContent = userInput;      // SAFE: the tags are shown as plain text
show('textContent shows tags as text: ' + (box.children.length === 0));
// Output: innerHTML shows tags as real: true
// Output: textContent shows tags as text: true
// Rule: use textContent for anything a user can type.

// 4. setAttribute / getAttribute
link.setAttribute('href', 'https://example.com');
show('href is: ' + link.getAttribute('href'));
// Output: href is: https://example.com

// 5. value - the current text inside an input
nameInput.value = 'nasif';
show('input value: ' + nameInput.value);
// Output: input value: Alice (and the input box on the page shows Alice)
