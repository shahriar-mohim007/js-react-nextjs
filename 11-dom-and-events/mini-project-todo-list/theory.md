# Theory: The todo-list mini project

*Written for someone who is not a frontend engineer.*

## The one-sentence version

A todo list is the "hello world" of interactive pages. It uses everything from this module: select, change, create, remove, and events.

## The shape of every small interactive page

```
        ┌─────────────┐
 user → │   event     │  (click, submit)
        └──────┬──────┘
               ▼
        change the data      todos = [ {text, done}, ... ]
               ▼
        redraw the list      (create elements from the data)
```

The pattern is **event → update data → redraw**. That loop is the core of every front-end app, including React apps.

## The pieces in this project

| Feature | Concept used |
|---|---|
| Add a todo | the `submit` event and `preventDefault()`; create an element and append it |
| Mark done | a click, then toggle a CSS class |
| Delete | a click, then `remove()` |
| Handling clicks on many items | **event delegation** (one listener on the list) |

## Where the data lives

A beginner-friendly design keeps the truth in a plain JavaScript **array of objects**, not in the page. The page is just a picture of that array. If you change the array and redraw, the page follows.

This is the idea React is built on: *the UI is a function of the data*. By hand you have to remember to redraw. React redraws automatically when the data changes.

## Things to notice while you build it

- Clear the list before redrawing, or you get duplicates.
- Don't rely on reading `textContent` to find out what a todo says. Keep an `id` in the data.
- Refresh the page and everything is gone, because nothing is saved. (Saving would need `localStorage` or a server.)

## Try it

Open `lesson.html` and use the app. Then read `lesson.js` and find the three parts: the data array, the redraw function, and the event listeners. Finally, `exercise.html` asks you to add a "Clear completed" button.
