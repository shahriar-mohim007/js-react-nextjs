# Theory: What is the DOM?

*Written for someone who is not a frontend engineer.*

## The one-sentence version

The **DOM** is what the browser builds in memory from your HTML: a tree of objects you can read and change with JavaScript.

## Backend analogy

You know what happens when a Python program parses an XML or JSON file into nested objects. The browser does the same with HTML. The HTML file is the *source text*. The DOM is the *parsed, in-memory object tree*.

```
HTML file (text)            DOM (live objects in the browser)

<body>                      document
  <h1>Hi</h1>                └─ body
  <ul>                           ├─ h1        text: "Hi"
    <li>One</li>                 └─ ul
    <li>Two</li>                     ├─ li    text: "One"
  </ul>                              └─ li    text: "Two"
</body>
```

## Key ideas

- **Every tag becomes an object** (a "node"). `<li>` becomes an object with properties like `textContent` and `children`.
- **Nodes have relationships**: a parent, children and siblings, exactly like a tree data structure.
- **`document` is the root.** Everything starts from it: `document.body`, `document.title`.
- **The DOM is live.** If JavaScript changes a node, the browser repaints that part of the screen immediately.
- **The HTML file never changes.** If you edit the DOM and refresh the page, your changes are gone, because the browser rebuilds the tree from the same HTML file.

## Why a backend dev should care

When a web page "updates without reloading", this is what happened: some JavaScript changed the DOM. The server wasn't involved in that step.

React (the next thing you will learn) is a tool that manages these changes for you. To appreciate it, you first see how it is done by hand.

## Words you will see

| Word | Meaning |
|---|---|
| Node / element | One object in the tree (an element is a node made from a tag) |
| Parent / child | Tree relationship (`ul` is the parent of `li`) |
| `document` | The root object, your entry point |
| DevTools | The browser's built-in inspector (F12 or Cmd+Option+I) |

## Try it

Open `lesson.html`, then DevTools → **Elements** tab. You will see the tree. Open the **Console** tab and run `document.body`. Compare what you see with `lesson.js`.
