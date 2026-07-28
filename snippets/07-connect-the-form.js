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
