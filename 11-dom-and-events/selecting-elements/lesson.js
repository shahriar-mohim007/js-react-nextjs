// Topic: Selecting elements - find an element before you can change it

const out = document.getElementById('out');

function show(text) {
  out.textContent += text + '\n';
  console.log(text);
}

// 1. getElementById - one element by its id (or null if missing)
const title = document.getElementById('title');
show('by id: ' + title.textContent);
// Output: by id: Selecting elements (lesson)

// 2. querySelector - FIRST element matching a CSS selector
const firstItem = document.querySelector('.item');
show('first .item: ' + firstItem.textContent);
// Output: first .item: Apple

// 3. querySelectorAll - ALL matches, as a NodeList
const items = document.querySelectorAll('.item');
show('how many .item: ' + items.length);
// Output: how many .item: 3

// 4. NodeList is NOT an array: it has forEach, but not map/filter
items.forEach(item => show('forEach: ' + item.textContent));
// Output: forEach: Apple / forEach: Banana / forEach: Cherry (one per line)

// 5. Array.from turns it into a real array
const names = Array.from(items).map(item => item.textContent);
show('as array: ' + names.join(', '));
// Output: as array: Apple, Banana, Cherry

// Missing element: querySelector returns null, so check before using it
const missing = document.querySelector('.nope');
show('missing is null? ' + (missing === null));
// Output: missing is null? true
