// SOLUTION: Changing styles and classes

const out = document.getElementById('out');
const title = document.getElementById('title');
const box = document.getElementById('box');
const note = document.getElementById('note');

function show(message) {
  if (out) out.textContent += message + '\n';
  console.log(message);
}

// TODO 1
if (title) title.style.color = 'blue';
// Output: the heading is blue

// TODO 2
if (box) box.classList.add('highlight');
// Output: yellow, bold box text

// TODO 3
if (note) {
  note.classList.toggle('hidden');
  show(note.classList.contains('hidden'));
}
// Output: true (the note is hidden)

// TODO 4 (extra)
if (box) box.classList.remove('highlight');
// Output: the yellow background is gone
