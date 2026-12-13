# Module 1 Setup: Intro, What is JavaScript, Dev Environment

## 1. About this course

A beginner JavaScript course in 6 modules: basics, operators, control flow, objects, arrays, functions.
Each topic has a lesson, an exercise, a solution, and a short quiz. Everything runs with Node.js.

## 2. What is JavaScript?

JavaScript is a programming language. It runs in two main places:

- **Browser**: makes web pages interactive (buttons, forms, animations).
- **Node.js**: runs JavaScript outside the browser (scripts, servers, tools). This course uses Node.

**ECMAScript (ES)** is the official standard that defines the language. JavaScript is the most common
implementation of it. "ES2015" (ES6) was the big update that added `let`, `const`, arrow functions, and more.

## 3. Set up your environment

1. Install **Node.js** (LTS version): https://nodejs.org
2. Install **VS Code**: https://code.visualstudio.com
3. Check Node works: open a terminal and run `node --version`.

### Run your first file

Create `hello.js` (already included in this folder):

```js
console.log('Hello, world!');
```

Run it from the project root:

```
node 01-basics/setup/hello.js
```

Expected output: `Hello, world!`

### Run JavaScript in a browser

Create two files in the same folder.

`index.html`:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello</h1>
    <script src="script.js"></script>
  </body>
</html>
```

`script.js`:

```js
console.log('Hello from the browser!');
```

Open `index.html` in a browser, then open DevTools (F12 or Cmd+Option+I) and check the **Console** tab.
