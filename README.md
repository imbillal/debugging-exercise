# Team Directory — Debugging Exercise

A small React app that lists people on a team. You can search, sort, mark favorites and write a note per person.

The app runs, but users have reported several bugs. Your job is to find and fix them.
**You may (and are encouraged to) use AI tools** (Copilot, ChatGPT, Claude, Cursor, …). We care about how you use them: what you ask, how you check the answer, and whether you understand the fix.

## Setup

Requirements: Node 18+.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Project structure

```
src/
  App.jsx                 page state: search, results, sorting, favorites
  api.js                  fake API with random network delay
  data.js                 sample people
  utils.js                debounce helper
  components/
    SearchBar.jsx         search input (debounced)
    PeopleList.jsx        renders the list
    PersonRow.jsx         one person: favorite star + note field
    LastUpdated.jsx       "page open for Xs" timer
    RequestLog.jsx        "Mock API requests" panel (dev tool)
```

## Mock API requests panel

There is no real backend. `api.js` filters local data and answers after a random delay (150–1200ms) to act like a slow network.

The panel on the right shows every call to the API, newest first: the search term, its delay, whether it is still pending, how many results it returned, and in which order it finished. Use it to see what each keystroke triggers. You don't need to change the panel or the logging part of `api.js`.

Note: in development React StrictMode runs effects twice, so the first page load shows 2 requests. That is expected.

## Reported bugs

1. **Typing in the search box is broken.** Letters disappear or the text jumps back to what it was before. Typing quickly loses characters.
2. **The search does not seem to be debounced.** The Mock API requests panel shows a request for almost every key press.
3. **Wrong results sometimes.** After typing a search, the list occasionally shows results for an older search term instead of what is in the box.
4. **Clicking a star does nothing**, until you do something else on the page (for example type in the search box). The favorites counter does not update either.
5. **Notes move to the wrong person.** Write a note next to someone, then click Sort: the note stays in the same position but is now next to a different person.

## What we expect

When you are done, the app should work like this:

1. **Typing works normally.** Every letter you type stays in the search box, even when typing fast. Nothing jumps back or disappears.
2. **The API is called only after the user stops typing** (about 400ms), not on every key press. Typing "engineer" quickly should send one request, not eight.
3. **The list always matches the search box.** The results shown are for the text currently in the box, never for an older search, even if an older request finishes later.
4. **Favorites update right away.** Clicking a star fills or empties it immediately, and the favorites counter changes with it.
5. **Notes stay with the right person.** After sorting (A → Z or Z → A), each note is still next to the person it was written for.

Use the Mock API requests panel to check 2 and 3.
