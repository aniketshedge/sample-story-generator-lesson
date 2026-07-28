# Understanding snippet 07: Connect the complete flow

This final snippet connects the earlier functions to the form's submit event.

## Listen for submission and validate the key

```js
// 7. Run the complete story-making process when the form is submitted.

storyForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const storyOptions = getStoryOptions();

  if (!storyOptions.apiKey) {
    apiKeyInput.setCustomValidity("Enter a Gemini API key to create a story.");
    apiKeyInput.reportValidity();
    apiKeyInput.setCustomValidity("");
    return;
  }
```

The asynchronous event listener runs when the form is submitted. `preventDefault()` stops the browser from refreshing the page.

The program collects the current inputs and checks the API key. `setCustomValidity()` supplies a useful validation message, `reportValidity()` asks the browser to display it, and the next call clears the custom error for future checks. `return` prevents an API request without a key.

## Run the asynchronous story process

```js
  setLoading(true);

  try {
    const prompt = buildPrompt(storyOptions);
    const markdown = await generateStory(storyOptions.apiKey, prompt);
    renderStory(markdown);
  } catch (error) {
    console.error("Story generation failed.", error);
    showError();
  } finally {
    setLoading(false);
  }
});
```

The loading state begins before the request. Inside `try`, the program builds the prompt, waits for Gemini, and renders the returned Markdown.

Any error thrown by the API, response extraction, or rendering moves execution to `catch`. The technical error is logged for debugging, while the learner sees the simpler error display.

`finally` runs after either success or failure. It always restores the button and marks the story panel as no longer busy.
