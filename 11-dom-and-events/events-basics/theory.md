# Theory: Events

*Written for someone who is not a frontend engineer.*

## The one-sentence version

An **event** is something that happens on the page (a click, a key press, a form submit). You attach a function that the browser calls when it happens.

## Backend analogy

It is a webhook or a callback. You register a handler, and later the browser calls it with the details. Your code doesn't wait in a loop. It says "when this happens, run this".

```js
button.addEventListener('click', (event) => {
  console.log('clicked!')
})
```

This is the same callback idea as in the async module: the function runs *later*, when the event occurs.

## The parts

- **`addEventListener(type, handler)`** registers the handler. Common types: `click`, `input` (every keystroke in a field), `submit` (a form being sent), `keydown`.
- **The event object** is passed to your handler. `event.target` is the element that triggered it. For an input, `event.target.value` is what the user typed.
- **`event.preventDefault()`** cancels the browser's built-in behaviour.

## The most important example: forms

By default, submitting an HTML form **reloads the page** and sends the data to a server URL. In a JavaScript-driven page you usually don't want that. You handle the data yourself:

```js
form.addEventListener('submit', (event) => {
  event.preventDefault()          // stop the page reload
  console.log(input.value)        // use the data
})
```

Forgetting `preventDefault()` is the most common beginner bug: the page flashes and your data disappears.

## Why it matters

In React, `onClick={handler}` is this same mechanism with nicer syntax. The event object, `target` and `preventDefault` behave the same.

## Try it

Open `lesson.html`, click the element the lesson adds a listener to, and watch the page and the Console. Then open `exercise.html` and fill in the TODOs.
