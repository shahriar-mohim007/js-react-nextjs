# Theory: Event delegation

*Written for someone who is not a frontend engineer.*

## The one-sentence version

Instead of attaching a listener to every item, attach **one** listener to the parent and work out which child was clicked.

## Step 1: events bubble

When you click a `<li>`, the browser doesn't tell only that `<li>`. The event **bubbles up**: the `<li>` hears it, then its `<ul>`, then `<body>`, then `document`.

```
click on <li>  →  li hears it  →  ul hears it  →  body hears it  →  document
```

## Step 2: delegation uses that

```js
list.addEventListener('click', (event) => {
  const item = event.target.closest('li')   // which <li> was it?
  if (!item) return                          // clicked the gap between items
  console.log('clicked', item.textContent)
})
```

- `event.target` is the exact element clicked. It can be something *inside* the `<li>`, such as a `<span>`.
- `closest('li')` walks up the tree to find the nearest `<li>`, or returns `null` if there isn't one.

## Backend analogy

It is a router or a middleware. One entry point (the parent) receives every request and dispatches by looking at the details, instead of registering a separate handler per URL.

## Why it's useful

| Per-item listeners | One delegated listener |
|---|---|
| 1000 items = 1000 listeners | 1 listener |
| New items added later get **no** listener | New items work automatically |

The second point is the real reason. In a todo list, items are created while the page is running. A listener attached at start-up would miss them.

## Why it matters

React uses this idea internally. It also explains why `closest()` appears in so much DOM code.

## Try it

Open `lesson.html`, click an item, then use the lesson's button to add a new item and click that one too. It works without any new listener.
