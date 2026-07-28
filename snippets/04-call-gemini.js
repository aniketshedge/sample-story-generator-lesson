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

  if (!response.ok) {
    throw new Error(`The Gemini request failed with status ${response.status}.`);
  }

  const data = await response.json();
  return getStoryMarkdown(data);
}
