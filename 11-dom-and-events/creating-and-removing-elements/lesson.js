// Topic: Creating and removing elements - createElement, append, remove

const out = document.getElementById('out');
const fruits = document.getElementById('fruits');
const colors = document.getElementById('colors');

function show(text) {
  out.textContent += text + '\n';
  console.log(text);
}

// 1. createElement makes an element in memory; append puts it on the page
const apple = document.createElement('li');
apple.textContent = 'Apple';
fruits.append(apple);
show('fruits has ' + fruits.children.length + ' item');
// Output: fruits has 1 item (the page lists Apple)

// 2. BUILD A LIST FROM AN ARRAY with forEach
const names = ['Banana', 'Cherry'];
names.forEach(name => {
  const li = document.createElement('li');
  li.textContent = name;
  fruits.append(li);
});
show('fruits has ' + fruits.children.length + ' items');
// Output: fruits has 3 items (Apple, Banana, Cherry)

// 3. BUILD A LIST FROM AN ARRAY with map (this is how React thinks)
const colorNames = ['Red', 'Green', 'Blue'];
const colorItems = colorNames.map(color => {
  const li = document.createElement('li');
  li.textContent = color;
  return li;
});
colors.append(...colorItems); // spread: append accepts many elements
show('colors has ' + colors.children.length + ' items');
// Output: colors has 3 items

// 4. remove() takes an element off the page
fruits.children[0].remove();
show('after remove, fruits has ' + fruits.children.length + ' items');
// Output: after remove, fruits has 2 items (Banana, Cherry)
