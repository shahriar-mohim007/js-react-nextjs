# Quiz: Module 11 - DOM and Events

## 1. What is the DOM?

**Q1.** What is the DOM?
- a) The HTML file stored on the server
- b) A live tree of objects the browser builds from your page
- c) A CSS framework

<details><summary>Answer</summary>b — the browser turns HTML into objects that JavaScript can read and change.</details>

**Q2.** You run `document.body.textContent = 'Hi'`. What happens to the HTML file on disk?
- a) It is rewritten with "Hi"
- b) It is deleted
- c) Nothing, only the DOM in the browser changes

<details><summary>Answer</summary>c — the DOM is a live copy in memory; the source file stays as it was.</details>

**Q3.** Which object is the root of the DOM tree in JavaScript?
- a) `window.page`
- b) `document`
- c) `html.root`

<details><summary>Answer</summary>b — `document` is the entry point to the page.</details>

## 2. Selecting Elements

**Q1.** What does `document.querySelector('.item')` return?
- a) All elements with class `item`
- b) The first element with class `item`, or `null`
- c) An array of elements

<details><summary>Answer</summary>b — querySelector returns one element (the first match) or null.</details>

**Q2.** Will this work?
```js
document.querySelectorAll('li').map(li => li.textContent);
```
- a) Yes, returns an array of texts
- b) No, a NodeList has no `map`
- c) Yes, but only for one `li`

<details><summary>Answer</summary>b — use `Array.from(document.querySelectorAll('li')).map(...)`.</details>

**Q3.** Which is correct to select the element `<p id="title">`?
- a) `document.getElementById('#title')`
- b) `document.getElementById('title')`
- c) `document.querySelector('title')`

<details><summary>Answer</summary>b — getElementById takes the id with no `#`.</details>

## 3. Changing Content and Attributes

**Q1.** Which is the safest way to show text typed by a user?
- a) `el.innerHTML = text`
- b) `el.textContent = text`
- c) `el.outerHTML = text`

<details><summary>Answer</summary>b — textContent never turns the text into real HTML tags.</details>

**Q2.** What does this print?
```js
const box = document.createElement('div');
box.innerHTML = '<b>Hi</b>';
console.log(box.children.length);
```
- a) 0
- b) 1
- c) 2

<details><summary>Answer</summary>b — innerHTML parsed the string and created one real `<b>` element.</details>

**Q3.** How do you read what the user typed in `<input id="name">`?
- a) `name.textContent`
- b) `name.value`
- c) `name.innerHTML`

<details><summary>Answer</summary>b — inputs keep their text in the `value` property.</details>

## 4. Changing Styles and Classes

**Q1.** What does `el.classList.toggle('hidden')` do if `el` already has the class?
- a) Adds it a second time
- b) Removes it
- c) Throws an error

<details><summary>Answer</summary>b — toggle adds the class if missing and removes it if present.</details>

**Q2.** Which is the better habit?
- a) `el.style.display = 'none'` everywhere
- b) `el.classList.add('hidden')` with a `.hidden` CSS rule
- c) Editing the CSS file from JavaScript

<details><summary>Answer</summary>b — classes keep the look in CSS and are easy to undo.</details>

**Q3.** Which is the correct property name to set the font size?
- a) `el.style.font-size`
- b) `el.style.fontSize`
- c) `el.fontSize`

<details><summary>Answer</summary>b — style properties use camelCase in JavaScript.</details>

## 5. Creating and Removing Elements

**Q1.** What is missing for the new item to show on the page?
```js
const li = document.createElement('li');
li.textContent = 'Milk';
```
- a) Nothing, it shows up automatically
- b) `list.append(li)`
- c) `li.show()`

<details><summary>Answer</summary>b — createElement only makes the element in memory; you must add it to the page.</details>

**Q2.** Which removes an element from the page?
- a) `el.remove()`
- b) `el.delete()`
- c) `el.clear()`

<details><summary>Answer</summary>a — `remove()` takes the element out of the DOM.</details>

**Q3.** What does `list.append(...items)` do when `items` is an array of elements?
- a) Appends all of them
- b) Appends only the first
- c) Throws a syntax error

<details><summary>Answer</summary>a — the spread operator passes each element as a separate argument.</details>

## 6. Events Basics

**Q1.** What does `event.preventDefault()` do in a submit handler?
- a) Stops the page from reloading
- b) Deletes the form
- c) Stops all other JavaScript

<details><summary>Answer</summary>a — it cancels the browser's default action, here reloading the page.</details>

**Q2.** Which event fires on every keystroke in a text box?
- a) `change`
- b) `input`
- c) `submit`

<details><summary>Answer</summary>b — `input` fires each time the value changes.</details>

**Q3.** Spot the bug:
```js
btn.addEventListener('click', handleClick());
```
- a) Nothing, it is correct
- b) `handleClick` is called immediately; pass `handleClick` without `()`
- c) `click` must be uppercase

<details><summary>Answer</summary>b — `()` runs the function right away; pass the function itself.</details>

## 7. Event Delegation

**Q1.** What is event delegation?
- a) Putting one listener on a parent to handle events from its children
- b) Copying a listener onto every child
- c) Sending events to another page

<details><summary>Answer</summary>a — events bubble up, so the parent can catch them.</details>

**Q2.** Why use `event.target.closest('li')`?
- a) To find the `li` even when a child like a `span` was clicked
- b) To close the `li`
- c) To clone the `li`

<details><summary>Answer</summary>a — closest walks up the tree to the nearest matching ancestor.</details>

**Q3.** You add a new `li` to a list that has a delegated click listener on the `ul`. Does clicking it work?
- a) No, you must add a listener to the new `li`
- b) Yes, the parent listener handles it
- c) Only after refreshing the page

<details><summary>Answer</summary>b — the listener lives on the parent, so new children are covered automatically.</details>

## 8. Mini Project: Todo List

**Q1.** Why does the todo project keep a `todos` array and a `render()` function?
- a) Data is the source of truth and render redraws the page from it
- b) Arrays are faster than elements
- c) The DOM cannot store text

<details><summary>Answer</summary>a — change the data, then redraw; React automates this idea.</details>

**Q2.** Why use `textContent` for each todo label?
- a) It is shorter to type
- b) It safely shows user text without running HTML
- c) It makes text bold

<details><summary>Answer</summary>b — textContent avoids the innerHTML injection risk.</details>

**Q3.** How do you remove one todo from the array without mutating it?
- a) `todos = todos.filter(todo => todo.id !== id)`
- b) `todos.remove(id)`
- c) `delete todos`

<details><summary>Answer</summary>a — filter returns a new array without the matching todo.</details>

## 9. Summary of the DOM

**Q1.** What is the usual order of steps to add an item to the page?
- a) append, createElement, set text
- b) createElement, set text, append
- c) set text, append, createElement

<details><summary>Answer</summary>b — build the element first, then put it on the page.</details>

**Q2.** Which pair is correct?
- a) `querySelectorAll` returns an array
- b) `querySelectorAll` returns a NodeList
- c) `querySelectorAll` returns one element

<details><summary>Answer</summary>b — a NodeList has forEach but not map; use Array.from to convert it.</details>

**Q3.** A script in `<head>` tries `document.getElementById('out')` and gets `null`. Why?
- a) The page body has not been parsed yet
- b) `getElementById` is broken
- c) The id must be uppercase

<details><summary>Answer</summary>a — that is why we put the `<script>` at the end of the body.</details>
