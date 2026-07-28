# Understanding snippet 02: Read story options

This snippet collects the learner's three inputs and returns them as one JavaScript object.

```js
// 2. Read the three inputs and return them together in one object.

function getStoryOptions() {
  return {
    apiKey: apiKeyInput.value.trim(),
    genre: genreInput.value,
    storyIdea: storyIdeaInput.value.trim(),
  };
}
```

`function getStoryOptions()` defines a reusable task. The function reads the current `value` from each form control when it is called.

The returned object groups related values under the names `apiKey`, `genre`, and `storyIdea`. This makes it possible to pass the learner's choices around the program as one value.

`.trim()` removes spaces from the beginning and end of typed text. A story idea containing only spaces therefore behaves like an empty idea. The select menu already supplies a controlled value, so its genre does not need trimming.
