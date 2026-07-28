# Understanding snippet 06: Display application states

This snippet manages the loading indicator, safely renders the generated Markdown, and shows a basic error state.

## Start or finish loading

```js
// 6. Show the loading state, then safely display the finished story.

function setLoading(isLoading) {
  createButton.disabled = isLoading;
  createButtonLabel.textContent = isLoading
    ? "Creating your story…"
    : "Create my story";
  storyPanel.setAttribute("aria-busy", String(isLoading));

  if (!isLoading) {
    return;
  }
```

`setLoading()` receives a Boolean value: `true` to start loading or `false` to finish.

The button's `disabled` property prevents duplicate submissions. The ternary operator changes its label. `aria-busy` communicates the panel's state to assistive technology; `String()` converts the Boolean into the text required by an HTML attribute.

When loading is ending, `return` exits early because the story or error has already been placed in the panel.

## Construct the loading display

```js
  const loadingState = document.createElement("div");
  loadingState.className = "loading-state";
  loadingState.setAttribute("role", "status");

  const spinner = document.createElement("div");
  spinner.className = "loading-spinner";
  spinner.setAttribute("aria-hidden", "true");

  const message = document.createElement("p");
  message.className = "loading-message";
  message.textContent = "Creating your story…";

  loadingState.append(spinner, message);
  storyOutput.replaceChildren(loadingState);
  storyPanel.classList.remove("has-story");
  storyPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}
```

`document.createElement()` creates new elements in memory. Classes connect them to the spinner CSS. The status role makes the loading message accessible, while the purely visual spinner is hidden from screen readers.

`append()` places the spinner and message inside the loading container. `replaceChildren()` removes the previous panel contents and inserts the loader. The panel is scrolled into view, which is especially useful when the layout has one column on a smaller screen.

## Render and sanitize the story

```js
function renderStory(markdown) {
  if (!window.marked || !window.DOMPurify) {
    throw new Error("The Markdown libraries did not load.");
  }

  const html = marked.parse(markdown);
  storyOutput.innerHTML = DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
  });
  storyPanel.classList.add("has-story");
  storyOutput.focus({ preventScroll: true });
  storyPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}
```

The first check confirms that both external libraries are available.

Marked parses the Markdown into HTML. That generated HTML is untrusted, so DOMPurify sanitizes it before `innerHTML` places it on the page. The HTML profile restricts sanitization to ordinary HTML.

Adding `has-story` triggers the reveal animation. Focus moves to the story for keyboard and assistive-technology users, while the panel scrolls into view visually.

## Show a basic error

```js
function showError() {
  const message = document.createElement("p");
  message.className = "error-message";
  message.textContent =
    "The story could not be created. Check the API key and internet connection, then try again.";

  storyOutput.replaceChildren(message);
  storyPanel.classList.remove("has-story");
}
```

The error uses `textContent`, so its fixed text is treated as plain text rather than HTML. It replaces whichever state was previously in the story panel and removes the story-animation class.
