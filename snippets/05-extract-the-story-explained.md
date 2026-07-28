# Understanding snippet 05: Extract the story

Gemini returns a structured JSON object rather than only the story text. This snippet navigates that structure and produces one Markdown string.

## Find and validate the parts array

```js
// 5. Find the Markdown text inside Gemini's nested response data.

function getStoryMarkdown(data) {
  const parts = data.candidates?.[0]?.content?.parts;

  if (!Array.isArray(parts)) {
    throw new Error("The Gemini response did not contain a story.");
  }
```

The story is normally inside the first candidate's content and parts. `[0]` selects the first candidate.

Optional chaining (`?.`) stops safely if an expected value is missing instead of immediately causing a property-access error. `Array.isArray()` then confirms that `parts` is actually an array before the program tries to process it.

## Combine the text

```js
  const markdown = parts
    .map((part) => part.text || "")
    .join("\n")
    .trim();

  if (!markdown) {
    throw new Error("The Gemini response contained an empty story.");
  }

  return markdown;
}
```

`.map()` transforms every part into its text. `part.text || ""` substitutes an empty string if a part has no text.

`.join("\n")` combines those strings with line breaks, and `.trim()` removes unwanted spaces around the final result. The second check rejects an empty story. If text exists, the function returns the completed Markdown.
