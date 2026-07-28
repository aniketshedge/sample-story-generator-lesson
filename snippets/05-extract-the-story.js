// 5. Find the Markdown text inside Gemini's nested response data.

function getStoryMarkdown(data) {
  const parts = data.candidates?.[0]?.content?.parts;

  if (!Array.isArray(parts)) {
    throw new Error("The Gemini response did not contain a story.");
  }

  const markdown = parts
    .map((part) => part.text || "")
    .join("\n")
    .trim();

  if (!markdown) {
    throw new Error("The Gemini response contained an empty story.");
  }

  return markdown;
}
