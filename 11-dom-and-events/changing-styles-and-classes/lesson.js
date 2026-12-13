// Topic: Changing styles and classes - style.color, classList.add/remove/toggle

const out = document.getElementById('out');
const text = document.getElementById('text');
const note = document.getElementById('note');

function show(message) {
  out.textContent += message + '\n';
  console.log(message);
}

// 1. style - sets INLINE styles (camelCase property names)
text.style.color = 'tomato';
text.style.fontSize = '24px';
show('inline color: ' + text.style.color);
// Output: inline color: tomato (and the paragraph turns red and bigger)

// 2. classList - add, remove, contains
text.classList.add('highlight');
show('has highlight? ' + text.classList.contains('highlight'));
// Output: has highlight? true (yellow background)
text.classList.remove('highlight');
show('has highlight? ' + text.classList.contains('highlight'));
// Output: has highlight? false

// 3. toggle - add if missing, remove if present
note.classList.toggle('hidden');
show('note hidden after 1st toggle? ' + note.classList.contains('hidden'));
note.classList.toggle('hidden');
show('note hidden after 2nd toggle? ' + note.classList.contains('hidden'));
// Output: note hidden after 1st toggle? true
// Output: note hidden after 2nd toggle? false

// 4. PREFER CLASSES OVER INLINE STYLE
// Classes keep the look in CSS and the logic in JS, and are easy to undo.
text.classList.add('highlight');
// Output: the paragraph has a yellow background again
