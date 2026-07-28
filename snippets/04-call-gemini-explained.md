# Understanding snippet 04: Call Gemini

This snippet sends the prompt to the Gemini API and waits for the response.

## Send the request

```js
// 4. Send the prompt to Gemini and wait for its JSON response.

async function generateStory(apiKey, prompt) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    }),
  });
```

`async` marks a function that performs work which may finish later. `await` pauses this function until `fetch()` receives an HTTP response, while the rest of the browser remains usable.

The request uses:

- `POST` because the application is sending content;
- `Content-Type` to identify the body as JSON;
- `x-goog-api-key` to authenticate the request; and
- `JSON.stringify()` to convert a JavaScript object into JSON text.

The nested `contents`, `role`, `parts`, and `text` structure follows the format expected by Gemini's `generateContent` endpoint.

## Check and decode the response

```js
  if (!response.ok) {
    throw new Error(`The Gemini request failed with status ${response.status}.`);
  }

  const data = await response.json();
  return getStoryMarkdown(data);
}
```

`response.ok` is true for a successful HTTP status. If it is false, `throw` stops the normal flow and sends an `Error` to the later `catch` block.

For a successful response, `response.json()` converts the returned JSON text into JavaScript data. The function then passes that data to `getStoryMarkdown()` and returns the story it extracts.
