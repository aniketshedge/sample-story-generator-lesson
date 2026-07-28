# Understanding snippet 01: Select page elements

This snippet saves the Gemini model address and creates JavaScript references to the HTML elements used by the application.

## Model and API address

```js
// 1. Save the model address and the page elements the program will use.

const MODEL_NAME = "gemini-3.6-flash";
const API_URL =
  `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent`;
```

`const` creates a variable whose value will not be reassigned. Keeping the model name in one variable makes it easier to update later.

The API URL is built with a template literal. `${MODEL_NAME}` inserts the model name into the endpoint instead of repeating it manually.

## Form and input references

```js
const storyForm = document.querySelector("#story-form");
const apiKeyInput = document.querySelector("#api-key");
const genreInput = document.querySelector("#genre");
const storyIdeaInput = document.querySelector("#story-idea");
const createButton = document.querySelector("#create-button");
const createButtonLabel = document.querySelector("#create-button-label");
const storyPanel = document.querySelector("#story-panel");
const storyOutput = document.querySelector("#story-output");
```

`document.querySelector()` finds the first element matching a CSS selector. A selector beginning with `#` looks for an HTML element with that ID.

Each result is stored in a clearly named variable. Later snippets can read input values, change the button, mark the story panel as busy, and replace the output without searching the page again.
