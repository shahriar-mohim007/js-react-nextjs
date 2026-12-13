// EXERCISE: Creating and removing elements
// Solve the TODOs below. Open exercise.html in a browser and check the page + Console.

const out = document.getElementById('out');
const fruits = document.getElementById('fruits');
const colors = document.getElementById('colors');

function show(text) {
  if (out) out.textContent += text + '\n';
  console.log(text);
}

// TODO 1: Create an <li> with the text "Plum" and append it to #fruits
// Expected result: the fruits list shows Apple, Banana, Plum

// TODO 2: Given the array below, build one <li> per color (use map or forEach) and append them to #colors
const colorNames = ['Red', 'Green', 'Blue'];
// Expected result: the colors list shows Red, Green, Blue

// TODO 3: Remove the LAST item of #fruits (use fruits.lastElementChild)
// Expected result: the fruits list shows Apple, Banana

// TODO 4 (extra): Show how many items #fruits has now
// Expected result: the page shows 2
