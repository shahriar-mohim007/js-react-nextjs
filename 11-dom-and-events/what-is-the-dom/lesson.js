// Topic: What is the DOM - the browser's live tree of your page
// The DOM (Document Object Model) is the page turned into JavaScript objects.
// Open lesson.html in a browser and check the page and the Console.

const out = document.getElementById('out');

// Helper: print on the page AND in the console
function show(text) {
  out.textContent += text + '\n';
  console.log(text);
}

// 1. `document` IS THE ROOT OF THE TREE
show('document.title = ' + document.title);
// Output (page + console): document.title = What is the DOM - lesson

// 2. EVERY TAG BECOMES AN OBJECT (open the console to explore it)
console.log(document.body);
show('body tag name: ' + document.body.tagName);
// Output: body tag name: BODY

// 3. THE TREE: parents and children
const list = document.getElementById('list');
show('list has ' + list.children.length + ' children');
show('first child text: ' + list.children[0].textContent);
show('parent of list: ' + list.parentElement.tagName);
// Output: list has 3 children
// Output: first child text: One
// Output: parent of list: BODY

// 4. DOM vs HTML SOURCE
// The DOM is live. JavaScript changes it, but the HTML file stays the same.
// Right-click > View Page Source still shows the old text; the page shows the new one.
document.getElementById('intro').textContent = 'JavaScript changed this text in the DOM.';
// Output: the paragraph at the top now says "JavaScript changed this text in the DOM."
