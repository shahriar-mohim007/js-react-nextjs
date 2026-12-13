# Theory: Changing styles and classes

*Written for someone who is not a frontend engineer.*

## The one-sentence version

You change how something **looks** by switching CSS classes on and off, not by writing colors into your JavaScript.

## Quick background: HTML, CSS, JS

- **HTML** says *what* is on the page (a heading, a button).
- **CSS** says *how it looks* (red, big, hidden). A CSS **class** is a named bundle of looks, such as `.done { text-decoration: line-through; }`.
- **JavaScript** says *what happens* (a click, new data).

Keeping these separate means a designer can change the look without touching your code.

## Two ways to style from JavaScript

| Way | Example | Use it |
|---|---|---|
| Inline style | `el.style.color = 'red'` | rarely |
| **Classes** | `el.classList.add('done')` | **preferred** |

The `classList` methods:
- `add('x')` adds the class
- `remove('x')` removes it
- `toggle('x')` adds it if missing, removes it if present
- `contains('x')` returns true or false

## Why classes are better

- The look lives in one place (the CSS), not scattered through the code.
- Your JavaScript only describes the *state* (`done`, `hidden`, `active`), and the CSS decides what that state looks like.

This is the same idea as keeping SQL out of your business logic: one layer describes the state and another decides how to show it. It's also how React apps work. Components set a `className`, and CSS does the styling.

## Try it

Open `lesson.html`. Then in the Console run `document.body.classList.toggle('x')` and look at the Elements tab to see the class appear and disappear.
