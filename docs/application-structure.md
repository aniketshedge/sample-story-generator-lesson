# Application structure

## Overview

Story Spark is a static single-page application. The browser reads the learner's three inputs, shows a loading state, creates a structured prompt, sends one request to Gemini, and safely displays the returned Markdown.

See the [application flow diagrams](application-flow.md) for GitHub-rendered overview and detailed component diagrams.

```text
API key + genre + optional idea
                ↓
          buildPrompt()
                ↓
        setLoading(true)
                ↓
         generateStory()
                ↓
     Gemini generateContent API
                ↓
       getStoryMarkdown()
                ↓
          renderStory()
                ↓
     Marked → DOMPurify → page
                ↓
       setLoading(false)
```

## Files in each application version

- `index.html` contains the page structure, form, output area, and pinned browser-library links.
- `styles.css` contains the complete responsive presentation.
- `script.js` contains the interaction and API logic.

Both `starter/` and `final/` are self-contained. The duplicated HTML and CSS are intentional so either folder can be copied and opened independently.

## Main JavaScript functions

### `getStoryOptions()`

Reads the API key, genre, and optional story idea. It uses `.trim()` to remove unwanted spaces and returns the values together in one object.

### `buildPrompt(storyOptions)`

Uses a conditional to decide whether Gemini should follow the learner's idea or invent a surprise. It adds story and Markdown constraints through a template literal.

### `generateStory(apiKey, prompt)`

Sends a `POST` request to Gemini with `fetch()` and waits for the JSON response. The API key travels in the `x-goog-api-key` header rather than the URL.

### `getStoryMarkdown(data)`

Reads the returned text from Gemini's nested candidates, content, and parts data. It also detects a missing or empty story.

### `setLoading(isLoading)`

Disables and relabels the submit button, updates `aria-busy`, and shows a spinner with an accessible status message while the request is running. A `finally` block restores the interface after either success or failure.

### `renderStory(markdown)`

Marked converts Markdown into HTML. DOMPurify then sanitizes that HTML before it is placed in the page.

## External services and libraries

- Gemini endpoint: `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent`
- Marked: `https://cdn.jsdelivr.net/npm/marked@18.0.7/lib/marked.umd.js`
- DOMPurify: `https://cdn.jsdelivr.net/npm/dompurify@3.4.12/dist/purify.min.js`

These are external dependencies and can change. Recheck them before a course release.

## Credential behavior

The page does not write the API key to local storage, session storage, cookies, source code, or the URL. It remains visible to JavaScript in the browser for the duration of the page and is sent to Google's API when a story is requested.

This design is suitable only for the agreed proof of concept. A production application would normally place credential handling behind a controlled service.

## Updating the project

When changing the interface, keep `starter/index.html` and `final/index.html` aligned. When changing presentation, update both copies of `styles.css`. When changing the learning sequence, update the numbered snippets and confirm that their combined code still matches `final/script.js`.
