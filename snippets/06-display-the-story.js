// 6. Show the loading state, then safely display the finished story.

function setLoading(isLoading) {
  createButton.disabled = isLoading;
  createButtonLabel.textContent = isLoading
    ? "Creating your story…"
    : "Create my story";
  storyPanel.setAttribute("aria-busy", String(isLoading));

  if (!isLoading) {
    return;
  }

  const loadingState = document.createElement("div");
  loadingState.className = "loading-state";
  loadingState.setAttribute("role", "status");

  const spinner = document.createElement("div");
  spinner.className = "loading-spinner";
  spinner.setAttribute("aria-hidden", "true");

  const message = document.createElement("p");
  message.className = "loading-message";
  message.textContent = "Creating your story…";

  loadingState.append(spinner, message);
  storyOutput.replaceChildren(loadingState);
  storyPanel.classList.remove("has-story");
  storyPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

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
