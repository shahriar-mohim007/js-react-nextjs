# Theory: Creating and removing elements

*Written for someone who is not a frontend engineer.*

## The one-sentence version

You can build new elements in JavaScript and attach them to the page, or delete them. This is how a page shows data it didn't have when it loaded.

## Backend analogy

The server sent a page. Now new data arrives (from an array, or later from an API). Your code turns each data item into a DOM element, like a template loop in Django (`{% for item in items %}`) but running in the browser.

## The three steps

```js
const li = document.createElement('li')   // 1. make a detached element
li.textContent = 'Buy milk'                // 2. fill it in
list.append(li)                            // 3. attach it to the page
```

- Until step 3, the element exists in memory only and is not visible.
- `el.remove()` deletes an element from the page.

## Rendering a list from data

```js
const items = ['milk', 'eggs', 'bread']
items.forEach((item) => {
  const li = document.createElement('li')
  li.textContent = item
  list.append(li)
})
```

This is the core pattern behind every dynamic page: **data in, elements out**. It's the same `map` you learned in the arrays module, producing DOM elements instead of strings.

## Gotchas

- If you run the loop twice, you get duplicates. Clear the list first (`list.replaceChildren()`) when you re-render.
- Build elements with `textContent`, not by gluing HTML strings, for the safety reason in the previous topic.

## Why it matters

Re-drawing lists when data changes is exactly the job React automates. By hand you have to clear and rebuild yourself, which gets messy fast. That mess is the reason React exists.

## Try it

Open `lesson.html`, then in the Console run `const li = document.createElement('li'); li.textContent = 'new'; document.querySelector('ul').append(li)`.
