# Story Spark

Story Spark is a small, frontend-only AI story generator for young learners. A learner chooses a genre, optionally shares an idea, and asks Gemini to create a short Markdown story with emoji scene breaks.

This repository contains the application code and supporting technical documentation. It intentionally does not contain the teacher lesson plan.

## Try the finished application

1. Open the `final` folder.
2. Double-click `index.html`.
3. Enter a Google AI Studio API key.
4. Choose a genre and optionally describe a story idea.
5. Select **Create my story**.

The application needs an internet connection for the Gemini API and its two browser libraries. It does not need installation, a local server, a package manager, or a build step.

Create an API key in [Google AI Studio](https://aistudio.google.com/app/apikey).

## Repository contents

```text
sample-story-generator-lesson/
├── starter/                 Styled starting point for learners
│   ├── index.html
│   ├── index-explained.md
│   ├── styles.css
│   ├── styles-explained.md
│   ├── script.js
│   └── script-explained.md
├── snippets/                Numbered JavaScript additions
│   ├── README.md
│   ├── 01-... through 07-...
│   └── Matching *-explained.md guides
├── final/                   Complete working application
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── docs/
│   └── application-structure.md
├── LICENSE
└── README.md
```

Start with `starter/`, add the files from `snippets/` in numerical order, and compare the result with `final/`.

Each code file in `starter/` has a matching `*-explained.md` companion that breaks the source into manageable chunks and explains what each part does.

Open the [HTML breakdown](starter/index-explained.md), [CSS breakdown](starter/styles-explained.md), or [JavaScript breakdown](starter/script-explained.md).

The [snippets index](snippets/README.md) links each numbered JavaScript addition to its corresponding explanation.

The [application flow diagrams](docs/application-flow.md) show both the high-level component pipeline and the detailed JavaScript function flow. GitHub renders the Mermaid diagrams directly in the documentation; the application itself does not depend on Mermaid.

## Current technical choices

- Plain HTML, CSS, and JavaScript
- Gemini REST API with `gemini-3.6-flash`
- Marked 18.0.7 for Markdown parsing
- DOMPurify 3.4.12 for sanitizing rendered HTML
- Native Unicode emoji for scene artwork

The model and library versions were checked in July 2026. Recheck external versions, availability, pricing, browser permissions, and platform terms before using the repository in a course.

## API key and privacy

The API key is read from a password field only when a story is requested. The application does not save it in browser storage, cookies, a URL, or a project file.

A frontend-only application cannot keep an API key secret. The password field only prevents casual on-screen viewing. Use this version for a controlled proof of concept, use a temporary restricted key where practical, and never commit a real key.

Do not enter names, contact information, school details, or other personal information in the story-idea field.
