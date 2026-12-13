# Theory: Changing content and attributes

*Written for someone who is not a frontend engineer.*

## The one-sentence version

Once you have selected an element, you can change its **text**, its **HTML**, and its **attributes**, and the page updates instantly.

## Backend analogy

An element is like a row object: it has a body (the content) and fields (the attributes). You are updating the object in memory, and the browser re-renders it. There is no server round trip.

## Text vs HTML

| Property | What it does | Safe with user input? |
|---|---|---|
| `el.textContent = '...'` | sets plain text. `<b>` shows as literal characters | **Yes** |
| `el.innerHTML = '...'` | parses the string as HTML | **No** |

### Why `innerHTML` is dangerous

If you build HTML from text a user typed, they can type `<img src=x onerror="steal()">` and the browser will run it. This attack is called **XSS** (cross-site scripting). It is the front-end cousin of SQL injection, and the fix is similar: don't mix untrusted data into code.

**Rule:** use `textContent` for anything that came from a user or an API. Use `innerHTML` only for HTML you wrote yourself.

## Attributes

An attribute is a setting on a tag, such as `href` on a link or `type` on an input.

- `el.setAttribute('href', '/about')` sets it. `el.getAttribute('href')` reads it.
- `input.value` reads and writes what is typed into a form field.

## Why it matters

React does these same operations for you when your data changes. Seeing them by hand explains why React is careful about escaping text.

## Try it

Open `lesson.html` and look at how the page changes. Then in the Console try `document.body.textContent = '<b>hi</b>'` and `document.body.innerHTML = '<b>hi</b>'`, and see the difference. Refresh to get the page back.
