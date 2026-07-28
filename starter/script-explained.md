# Understanding `script.js`

The starter JavaScript is deliberately short. It keeps the styled page stable until the numbered files from `snippets/` are added.

## Starter message

```js
/*
  STORY SPARK — STARTER JAVASCRIPT

  The page structure and styling are ready. Add the numbered files from the
  snippets folder below this comment, in order.
*/
```

This is a block comment. JavaScript ignores everything between `/*` and `*/`, so the text can explain the purpose of the file without affecting the program.

The numbered snippets will eventually replace the temporary code below and add the real Gemini interaction.

## Temporary form listener

```js
// Keep the starter page from refreshing before the learning snippets are added.
document.querySelector("#story-form").addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Starter ready! Add the numbered JavaScript snippets.");
});
```

`document.querySelector("#story-form")` finds the form whose ID is `story-form`.

`addEventListener("submit", ...)` tells the browser to run a function whenever that form is submitted. The function receives an event object describing what happened.

Forms normally refresh the page when submitted. `event.preventDefault()` cancels that default behavior, and `console.log()` places a short confirmation in the browser's developer console.

Before adding snippet 01, remove this temporary listener. The final snippet adds a new submit listener that performs the complete story-generation process.
