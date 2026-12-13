# Theory: Summary of the DOM

*Written for someone who is not a frontend engineer.*

## The whole module in one picture

```
HTML file ──parsed by browser──▶ DOM tree (live objects)
                                      ▲
         JavaScript:  select ─▶ change / create / remove
                                      ▲
                       events (click, submit, input) trigger it
```

## What each topic gave you

| Topic | Idea in one line |
|---|---|
| What is the DOM | The page is a live tree of objects |
| Selecting elements | `querySelector` finds a node; it can return `null` |
| Changing content | Use `textContent` for safety, not `innerHTML` with user input |
| Styles and classes | Toggle CSS classes; don't write styles in JS |
| Creating and removing | `createElement`, `append`, `remove`: data in, elements out |
| Events | `addEventListener`; `preventDefault` on forms |
| Event delegation | Events bubble up, so one listener on the parent handles all children |
| Todo list | event → update data → redraw |

## The mental model to keep

1. **Data** lives in JavaScript (arrays and objects).
2. **The page** is a picture of that data.
3. **Events** change the data.
4. After a change, the page must be **redrawn** to match.

Doing step 4 by hand is tedious and error-prone, because you have to find and update the right elements, avoid duplicates and keep things in sync. React automates step 4. You describe what the page should look like for the current data, and React updates the DOM for you.

## Common beginner mistakes

- Selecting an element that doesn't exist yet, or a typo in the selector, which gives `null`.
- Putting user text into `innerHTML` (security hole).
- Forgetting `preventDefault()` on a form `submit`.
- Adding items in a loop and forgetting to clear the old ones first.
- Adding listeners to items and missing the ones created later (use delegation).

## What comes next

React. Everything here maps over:
- the DOM tree is what React edits for you
- `onClick` is `addEventListener`
- `className` is the CSS class idea
- "the UI is a function of the data" is the loop above

## Try it

Do the quiz in `quizzes/11-dom-and-events.md`, then redo the todo list from memory without looking at the solution.
