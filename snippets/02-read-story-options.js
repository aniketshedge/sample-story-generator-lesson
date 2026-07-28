// 2. Read the three inputs and return them together in one object.

function getStoryOptions() {
  return {
    apiKey: apiKeyInput.value.trim(),
    genre: genreInput.value,
    storyIdea: storyIdeaInput.value.trim(),
  };
}
