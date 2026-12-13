// Topic: Event delegation - one listener on the parent handles all children

const out = document.getElementById('out');
const list = document.getElementById('list');
const addBtn = document.getElementById('add');

function show(text) {
  out.textContent += text + '\n';
  console.log(text);
}

// 1. ONE LISTENER ON THE PARENT
// Clicks on children "bubble up" to the <ul>, so we catch them here.
list.addEventListener('click', event => {
  // 2. event.target is the exact element that was clicked
  show('clicked a <' + event.target.tagName.toLowerCase() + '>');

  // 3. closest() walks up the tree to find the <li> (even if a <span> was clicked)
  const li = event.target.closest('li');
  if (!li) return;

  if (event.target.classList.contains('delete')) {
    li.remove();
    show('deleted an item');
  } else {
    li.classList.toggle('picked');
  }
});
// Output: clicking Dog toggles green + shows "clicked a <span>"
// Output: clicking x removes the row + shows "clicked a <button>" then "deleted an item"

// 4. WORKS FOR ELEMENTS ADDED LATER
// We never add a listener to the new <li>, but the parent still handles it.
let petNumber = 1;
addBtn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.innerHTML = '<span>Pet ' + petNumber + '</span> <button class="delete">x</button>';
  petNumber++;
  list.append(li);
});
// Output: new rows appear; clicking them and their x buttons works straight away
