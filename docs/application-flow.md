# Application flow diagrams

These diagrams explain how Story Spark moves information from the learner's inputs to the generated story. GitHub renders the Mermaid diagrams directly in this Markdown document.

The diagrams are documentation only. Story Spark does not load Mermaid and does not depend on it when the application runs.

## Overview component flow

```mermaid
flowchart TD
    A["Learner enters API key, genre, and optional idea"] --> B["HTML form"]
    B --> C["JavaScript reads the inputs"]
    C --> D["Prompt builder"]
    D --> E["Gemini API"]
    E --> F["JSON response containing Markdown"]
    F --> G["Response extractor"]
    G --> H["Marked converts Markdown to HTML"]
    H --> I["DOMPurify sanitizes the HTML"]
    I --> J["Story panel displays the safe result"]
```

At this level, the application is a pipeline:

1. HTML collects the learner's choices.
2. JavaScript reads the choices and creates a structured prompt.
3. The browser sends the prompt to Gemini through its API.
4. Gemini returns structured JSON containing the story as Markdown text.
5. The application extracts the Markdown.
6. Marked converts the Markdown to HTML.
7. DOMPurify sanitizes the HTML before the story panel displays it.

## Detailed function flow

```mermaid
flowchart TD
    A["HTML: API key, genre, optional idea"] --> B["getStoryOptions()"]
    B --> C["buildPrompt()"]
    C --> D["setLoading(true)"]
    D --> E["generateStory()"]
    E --> F["Gemini generateContent API"]
    F --> G["JSON response"]
    G --> H["getStoryMarkdown()"]
    H --> I["Markdown story"]
    I --> J["renderStory()"]
    J --> K["Marked: Markdown to HTML"]
    K --> L["DOMPurify: sanitize HTML"]
    L --> M["Story output"]
    M --> N["setLoading(false) in finally"]
```

The detailed view connects the components to the functions in `script.js`:

- `getStoryOptions()` reads and cleans the three inputs.
- `buildPrompt()` combines the genre, optional idea, formatting rules, and story rules.
- `setLoading(true)` disables the submit button and shows the accessible loading state.
- `generateStory()` sends the API request and waits for the response.
- `getStoryMarkdown()` extracts and validates the story text inside the response.
- `renderStory()` uses Marked and DOMPurify before displaying the result.
- `setLoading(false)` runs from `finally` so the button and busy state are restored after success or failure.

