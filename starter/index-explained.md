# Understanding `index.html`

`index.html` defines the content and structure of the Story Generator page. The browser reads it from top to bottom and turns its elements into the page that the learner sees.

The code below is presented in the same order as the complete `index.html` file.

## 1. Document setup and dependencies

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="Create a one-of-a-kind AI story from a genre and one small idea."
    />
    <title>AI Story Generator</title>
    <link rel="preconnect" href="https://cdn.jsdelivr.net" />
    <link rel="stylesheet" href="styles.css" />
    <script
      defer
      src="https://cdn.jsdelivr.net/npm/marked@18.0.7/lib/marked.umd.js"
    ></script>
    <script
      defer
      src="https://cdn.jsdelivr.net/npm/dompurify@3.4.12/dist/purify.min.js"
    ></script>
    <script defer src="script.js"></script>
  </head>
```

`<!doctype html>` tells the browser to use modern HTML. The `lang` attribute identifies the page language, while the two `meta` elements provide text encoding and responsive sizing.

The `link` element loads the local stylesheet. The three `script` elements load Marked, DOMPurify, and the application's JavaScript. `defer` makes the browser wait until the HTML has been read before running those scripts. Their order matters: the two libraries must be ready before `script.js` tries to use them.

## 2. Page shell, title, and form opening

```html
  <body>
    <div class="page-shell">
      <main class="workspace">
        <section class="creator-panel" aria-labelledby="page-title">
          <h1 id="page-title">Create a <span class="highlight">story with AI.</span></h1>
          <p class="intro">
            Pick a genre, add a spark of inspiration—or leave it blank for a
            surprise. Your story is only one click away.
          </p>

          <form id="story-form" class="story-form" autocomplete="off">
```

The `body` contains everything visible on the page. `main` identifies the page's primary content, and the first `section` contains the controls used to create a story.

The `id` values give JavaScript and accessibility features a reliable way to find elements. The `class` values connect the elements to CSS rules. The `aria-labelledby` attribute tells assistive technology which heading names the section.

## 3. API-key input

```html
            <div class="field">
              <div class="label-row">
                <label for="api-key">Gemini API key</label>
                <a
                  class="helper-link"
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noreferrer"
                >
                  Get a key <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div class="input-wrap">
                <span class="field-icon" aria-hidden="true">⌁</span>
                <input
                  id="api-key"
                  name="api-key"
                  type="password"
                  placeholder="Paste your key here"
                  autocomplete="off"
                  autocapitalize="none"
                  spellcheck="false"
                  required
                />
              </div>
            </div>
```

The `label` is connected to the input through `for="api-key"` and `id="api-key"`. Selecting the label therefore moves focus to the correct input.

`type="password"` hides the characters on screen, while `required` asks the browser to prevent an empty submission. The autocomplete, capitalization, and spellcheck settings reduce accidental changes to the key. These settings do not make a frontend API key secret; they only improve how the field behaves.

The arrow icon is decorative, so `aria-hidden="true"` keeps a screen reader from announcing it unnecessarily.

## 4. Genre selection

```html
            <div class="field">
              <label for="genre">Choose a genre</label>
              <div class="select-wrap">
                <span class="field-icon" aria-hidden="true">◇</span>
                <select id="genre" name="genre">
                  <option value="Adventure">Adventure</option>
                  <option value="Fantasy">Fantasy</option>
                  <option value="Mystery">Mystery</option>
                  <option value="Science fiction">Science fiction</option>
                  <option value="Comedy">Comedy</option>
                  <option value="Surprise me">Surprise me</option>
                </select>
              </div>
            </div>
```

`select` creates a menu with one choice from several `option` elements. The visible text tells the learner what each choice means, and each `value` is the string that JavaScript will read and add to the AI prompt.

## 5. Optional story idea

```html
            <div class="field">
              <div class="label-row">
                <label for="story-idea">Your story idea</label>
                <span class="optional-label">Optional</span>
              </div>
              <textarea
                id="story-idea"
                name="story-idea"
                rows="4"
                maxlength="500"
                placeholder="Describe any idea you have for the story. Leave it blank to be surprised!"
              ></textarea>
            </div>
```

`textarea` accepts a longer piece of text than a normal input. It is optional, so the learner can leave it blank. JavaScript later checks for that situation and asks Gemini to invent a surprise.

`maxlength="500"` sets a clear upper limit. The placeholder explains both possible ways to use the field without adding another permanent instruction to the page.

## 6. Submit button and privacy reminder

```html
            <button id="create-button" class="create-button" type="submit">
              <span id="create-button-label">Create my story</span>
              <span class="button-spark" aria-hidden="true">✦</span>
            </button>
          </form>

          <p class="privacy-reminder">
            <span aria-hidden="true">◉</span>
            Keep personal details out of your story idea.
          </p>
        </section>
```

Because the button has `type="submit"`, selecting it submits `story-form`. JavaScript listens for that event and takes control of the story-generation process.

The button and its text have separate IDs. This lets JavaScript disable the whole button while changing only its label to “Creating your story…”.

The privacy reminder is placed near the form so it is visible before a learner sends any text to the AI service.

## 7. Story-panel header

```html
        <section
          id="story-panel"
          class="story-panel"
          aria-labelledby="story-panel-title"
          aria-busy="false"
        >
          <div class="story-panel-header">
            <h2 id="story-panel-title">Your story</h2>
            <div class="window-dots" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
          </div>
```

The second section is the destination for the generated story. `aria-busy="false"` means that it is not currently being updated. JavaScript changes this value to `true` during the Gemini request and restores it afterward.

The three empty `span` elements become colored decorative dots through CSS. They do not communicate information, so their container is hidden from assistive technology.

## 8. Empty story state

```html
          <div
            id="story-output"
            class="story-output"
            tabindex="-1"
            aria-live="polite"
          >
            <div class="empty-state">
              <div class="empty-illustration" aria-hidden="true">
                <span class="moon">☾</span>
                <span class="book">📖</span>
                <span class="star star-one">✦</span>
                <span class="star star-two">·</span>
              </div>
              <p class="empty-title">A blank page is full of possibilities.</p>
              <p>Choose your ingredients and let the story begin.</p>
            </div>
          </div>
```

`story-output` begins with an empty state because no story exists yet. JavaScript replaces its children first with a loading indicator and later with either the generated story or an error message.

`aria-live="polite"` allows assistive technology to announce changes without interrupting the learner immediately. `tabindex="-1"` lets JavaScript move keyboard focus to the finished story even though this `div` is not normally in the tab order.

The illustration uses Unicode characters rather than image files.

## 9. Decorative fold and closing elements

```html
          <div class="paper-fold" aria-hidden="true"></div>
        </section>
      </main>
    </div>
  </body>
</html>
```

`paper-fold` is an empty decorative element that CSS turns into a folded corner. The remaining closing tags finish the story section, main content, page shell, body, and HTML document in the reverse order in which they were opened.
