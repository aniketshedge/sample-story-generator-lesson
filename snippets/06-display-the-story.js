// 6. Convert Markdown to HTML, clean it, and place it on the page.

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

function showError() {
  const message = document.createElement("p");
  message.className = "error-message";
  message.textContent =
    "The story could not be created. Check the API key and internet connection, then try again.";

  storyOutput.replaceChildren(message);
  storyPanel.classList.remove("has-story");
}
