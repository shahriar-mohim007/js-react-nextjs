# Theory: Selecting elements

*Written for someone who is not a frontend engineer.*

## The one-sentence version

Before you can change something on the page, you have to **find** it in the DOM tree. Selecting is that search.

## Backend analogy

It is a query. `querySelector('.card')` is like `SELECT ... WHERE class = 'card' LIMIT 1`, and `querySelectorAll` is the same query without the limit.

## The three tools

| Call | Returns | Use it for |
|---|---|---|
| `getElementById('title')` | one element, or `null` | something with a unique `id` |
| `querySelector('.card')` | the first match, or `null` | any CSS selector, one result |
| `querySelectorAll('li')` | a **NodeList** of all matches (empty if none) | many results |

A **CSS selector** is the same pattern language used in stylesheets:
- `#title`: the element with `id="title"`
- `.card`: elements with `class="card"`
- `li`: all `<li>` tags
- `ul li`: `<li>` tags inside a `<ul>`

## Two gotchas

1. **`null` is possible.** If nothing matches, `querySelector` returns `null`. Using it (`null.textContent`) crashes with a `TypeError`. That is why code often checks `if (el)` first.
2. **A NodeList is not an array.** It has `forEach` and `length`, but not `map` or `filter`. Convert it with `Array.from(nodeList)` when you need those.

## Why it matters

Every DOM job has two steps: **select**, then **change**. Most bugs come from selecting the wrong thing, or from selecting before the element exists. That's why the `<script>` tag sits at the end of the `<body>` in these pages.

## Try it

Open `lesson.html`, then DevTools → **Console**, and run `document.querySelectorAll('li')`. Then wrap it: `Array.from(document.querySelectorAll('li')).map(li => li.textContent)`.
