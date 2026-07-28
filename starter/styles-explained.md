# Understanding `styles.css`

`styles.css` controls the visual presentation of the Story Generator. It defines colors, spacing, typography, layout, interactive states, animations, and responsive behavior.

The code below follows the same order as the complete `styles.css` file. It is divided into sections so each visual responsibility can be understood separately.

## 1. Design tokens

```css
:root {
  --ink: #17182b;
  --muted: #696a7c;
  --paper: #fffdf8;
  --page: #f4f0e8;
  --purple: #7756d8;
  --purple-dark: #5b3eb7;
  --coral: #ff7b68;
  --mint: #bde9d7;
  --yellow: #ffd875;
  --line: #ded8ce;
  --shadow: 0 24px 70px rgba(49, 39, 74, 0.14);
  --serif: Georgia, "Times New Roman", serif;
  --sans: "Segoe UI", "Trebuchet MS", Arial, sans-serif;
}
```

`:root` represents the top level of the document. Properties beginning with `--` are CSS custom properties, often called variables.

The file can use values such as `var(--purple)` instead of repeating the same color. This keeps the design consistent and makes a future color change much easier. The final two variables define the two font families used by the interface.

## 2. Global browser defaults

```css
* {
  box-sizing: border-box;
}

html {
  min-width: 320px;
  color-scheme: light;
}

body {
  min-height: 100vh;
  margin: 0;
  color: var(--ink);
  background:
    radial-gradient(circle at 6% 10%, rgba(255, 216, 117, 0.35), transparent 22rem),
    radial-gradient(circle at 94% 88%, rgba(119, 86, 216, 0.14), transparent 28rem),
    var(--page);
  font-family: var(--sans);
}

button,
input,
select,
textarea {
  font: inherit;
}

a {
  color: inherit;
}
```

The universal `*` selector applies `border-box` sizing to every element. Widths and heights then include padding and borders, which makes layout calculations more predictable.

The body fills at least the browser height, removes its default margin, and layers two soft radial gradients over the page color. Form controls inherit the same font as the page instead of using browser-specific defaults.

## 3. Main two-column layout

```css
.page-shell {
  width: min(1440px, 100%);
  min-height: 100vh;
  margin: 0 auto;
  padding: clamp(42px, 7vw, 92px) clamp(22px, 5vw, 76px);
}

.workspace {
  display: grid;
  grid-template-columns: minmax(300px, 0.8fr) minmax(420px, 1.2fr);
  gap: clamp(36px, 7vw, 112px);
  align-items: start;
}

.creator-panel {
  position: relative;
  max-width: 540px;
}

.creator-panel::before {
  position: absolute;
  z-index: -1;
  top: 2.5rem;
  left: -3.5rem;
  width: 88px;
  height: 88px;
  border: 2px solid rgba(255, 123, 104, 0.4);
  border-radius: 54% 46% 62% 38%;
  content: "";
  transform: rotate(24deg);
}
```

`page-shell` limits the content width and centers it with automatic left and right margins. `clamp()` chooses a flexible value that never becomes smaller than its first value or larger than its third.

`workspace` uses CSS Grid to create the controls column and the wider story column. `minmax()` prevents either column from becoming unusably narrow.

`::before` creates a decorative shape without adding another HTML element. It is positioned behind the creator panel.

## 4. Main heading and introduction

```css
h1,
h2,
p {
  margin-top: 0;
}

#page-title {
  max-width: 520px;
  margin-bottom: 18px;
  font-family: var(--serif);
  font-size: clamp(2.65rem, 5vw, 5rem);
  font-weight: 500;
  letter-spacing: -0.055em;
  line-height: 0.98;
}

.highlight {
  position: relative;
  display: inline;
  color: var(--purple-dark);
  white-space: nowrap;
}

.highlight::after {
  position: absolute;
  z-index: -1;
  right: -0.05em;
  bottom: 0.03em;
  left: -0.02em;
  height: 0.22em;
  border-radius: 60% 40% 54% 46%;
  background: var(--yellow);
  content: "";
  transform: rotate(-1.5deg);
}

.intro {
  max-width: 500px;
  margin-bottom: 34px;
  color: var(--muted);
  font-size: 1.02rem;
  line-height: 1.7;
}
```

The grouped selector removes the browser's default top margin from headings and paragraphs. The page title uses the serif font, tight spacing, and a responsive size.

The highlighted words are purple. Their `::after` pseudo-element creates the yellow hand-drawn underline behind the text.

## 5. Form groups and labels

```css
.story-form {
  display: grid;
  gap: 22px;
}

.field {
  display: grid;
  gap: 8px;
}

.field label {
  font-size: 0.81rem;
  font-weight: 800;
  letter-spacing: 0.015em;
}

.label-row {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
}

.helper-link {
  color: var(--purple-dark);
  font-size: 0.75rem;
  font-weight: 750;
  text-decoration: none;
}

.helper-link:hover {
  text-decoration: underline;
}

.optional-label {
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 700;
}

.input-wrap,
.select-wrap {
  position: relative;
}

.field-icon {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 16px;
  color: var(--purple);
  font-size: 1.2rem;
  transform: translateY(-50%);
  pointer-events: none;
}
```

The form and each field use grid layout to create regular vertical spacing. `label-row` uses Flexbox to place a label on the left and supporting text on the right.

The input and select wrappers establish positioning areas for their icons. Each icon is centered vertically with `top: 50%` and a negative translation. `pointer-events: none` ensures that the icon cannot block a learner from selecting the control behind it.

## 6. Input, select, and textarea styling

```css
input,
select,
textarea {
  width: 100%;
  border: 1.5px solid var(--line);
  border-radius: 14px;
  outline: none;
  color: var(--ink);
  background: rgba(255, 253, 248, 0.86);
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;
}

input,
select {
  height: 53px;
  padding: 0 46px;
}

select {
  cursor: pointer;
}

textarea {
  min-height: 116px;
  padding: 15px 17px;
  line-height: 1.5;
  resize: vertical;
}

input::placeholder,
textarea::placeholder {
  color: #9a98a3;
}

input:focus,
select:focus,
textarea:focus {
  border-color: var(--purple);
  background: var(--paper);
  box-shadow: 0 0 0 4px rgba(119, 86, 216, 0.13);
}
```

The three form-control types share their basic border, color, and transition rules. Inputs and selects have a fixed height and enough horizontal padding for their icons. The textarea can grow vertically but cannot be dragged sideways and break the layout.

`:focus` styles make the active control easy to identify for mouse, touch, and keyboard users. The colored box shadow acts as a visible focus ring.

## 7. Generate button and privacy reminder

```css
.create-button {
  display: flex;
  width: 100%;
  min-height: 56px;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 2px;
  border: 0;
  border-radius: 14px;
  color: white;
  background: var(--purple);
  box-shadow: 0 12px 24px rgba(91, 62, 183, 0.24);
  cursor: pointer;
  font-weight: 850;
  letter-spacing: 0.01em;
  transition:
    transform 160ms ease,
    background 160ms ease,
    box-shadow 160ms ease;
}

.create-button:hover {
  background: var(--purple-dark);
  box-shadow: 0 15px 28px rgba(91, 62, 183, 0.3);
  transform: translateY(-2px);
}

.create-button:active {
  transform: translateY(0);
}

.create-button:focus-visible {
  outline: 3px solid var(--yellow);
  outline-offset: 3px;
}

.create-button:disabled,
.create-button:disabled:hover {
  background: #9485c5;
  box-shadow: none;
  cursor: wait;
  transform: none;
}

.button-spark {
  font-size: 1.05rem;
}

.privacy-reminder {
  display: flex;
  gap: 7px;
  align-items: center;
  margin: 17px 0 0;
  color: var(--muted);
  font-size: 0.7rem;
}

.privacy-reminder span {
  color: var(--coral);
  font-size: 0.55rem;
}
```

Flexbox centers the button label and spark. The hover and active selectors create small visual reactions, while `:focus-visible` supplies a strong keyboard focus indicator.

During story generation, JavaScript disables the button. The `:disabled` rules remove the hover movement, soften the color, and show a waiting cursor so the learner cannot accidentally send several requests.

## 8. Story-panel container and header

```css
.story-panel {
  position: relative;
  min-height: 685px;
  overflow: hidden;
  border: 1px solid rgba(23, 24, 43, 0.09);
  border-radius: 28px 28px 28px 8px;
  background:
    linear-gradient(rgba(119, 86, 216, 0.035) 1px, transparent 1px) 0 128px / 100% 34px,
    var(--paper);
  box-shadow: var(--shadow);
}

.story-panel::before {
  position: absolute;
  top: -48px;
  right: -40px;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background: rgba(189, 233, 215, 0.55);
  content: "";
}

.story-panel-header {
  position: relative;
  display: flex;
  min-height: 110px;
  align-items: center;
  justify-content: space-between;
  padding: 26px clamp(24px, 4vw, 42px);
  border-bottom: 1px solid rgba(23, 24, 43, 0.08);
  background: rgba(255, 253, 248, 0.9);
}

.story-panel-header h2 {
  margin-bottom: 0;
  font-family: var(--serif);
  font-size: 1.75rem;
  font-weight: 500;
}

.window-dots {
  display: flex;
  gap: 6px;
}

.window-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--line);
}

.window-dots span:nth-child(1) {
  background: var(--coral);
}

.window-dots span:nth-child(2) {
  background: var(--yellow);
}

.window-dots span:nth-child(3) {
  background: var(--mint);
}
```

The story panel resembles a large sheet of paper. A repeating linear gradient creates faint horizontal writing lines, while the border, unusual corner radius, and shadow separate the paper from the page.

The panel's pseudo-element adds a mint circle behind the header. `nth-child()` gives each decorative header dot a different color without requiring separate classes in the HTML.

## 9. Output area and empty illustration

```css
.story-output {
  position: relative;
  min-height: 574px;
  padding: clamp(34px, 5vw, 62px);
  outline: none;
}

.empty-state {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(330px, 78%);
  color: var(--muted);
  text-align: center;
  transform: translate(-50%, -50%);
}

.empty-illustration {
  position: relative;
  width: 150px;
  height: 125px;
  margin: 0 auto 25px;
  color: var(--purple);
}

.book {
  position: absolute;
  bottom: 0;
  left: 50%;
  font-size: 4.8rem;
  filter: saturate(0.8);
  transform: translateX(-50%);
}

.moon {
  position: absolute;
  top: -8px;
  left: 18px;
  color: var(--yellow);
  font-family: var(--serif);
  font-size: 3.7rem;
  text-shadow: 0 3px 0 var(--ink);
  transform: rotate(-12deg);
}

.star {
  position: absolute;
  color: var(--coral);
}

.star-one {
  top: 5px;
  right: 20px;
  font-size: 1.7rem;
}

.star-two {
  top: 39px;
  right: 2px;
  font-size: 2.5rem;
}

.empty-title {
  margin-bottom: 7px;
  color: var(--ink);
  font-family: var(--serif);
  font-size: 1.22rem;
}

.empty-state p:last-child {
  font-size: 0.84rem;
  line-height: 1.6;
}
```

The output area becomes the positioning container for both the empty and loading states. The `top`, `left`, and `transform` combination places the empty state exactly in its center.

The illustration is assembled from four Unicode characters. Absolute positioning arranges the book, moon, and stars inside one relatively positioned box.

## 10. Loading state

```css
.loading-state {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  width: min(330px, 78%);
  place-items: center;
  color: var(--muted);
  text-align: center;
  transform: translate(-50%, -50%);
}

.loading-spinner {
  width: 58px;
  height: 58px;
  margin-bottom: 20px;
  border: 5px solid rgba(119, 86, 216, 0.16);
  border-top-color: var(--purple);
  border-right-color: var(--coral);
  border-radius: 50%;
  animation: spin 850ms linear infinite;
  box-shadow: 0 8px 24px rgba(91, 62, 183, 0.12);
}

.loading-message {
  margin: 0;
  color: var(--ink);
  font-family: var(--serif);
  font-size: 1.18rem;
}
```

Like the empty state, the loading state is centered in the story panel. JavaScript creates these elements only while a request is active.

The spinner is an empty square made circular with `border-radius: 50%`. Most of its border is pale, but the top and right sides use stronger colors. Rotating the element creates the spinner effect.

## 11. Generated Markdown and error styles

```css
.story-panel.has-story .story-output {
  animation: reveal-story 440ms ease both;
}

.story-output > h1:first-child {
  margin: 0 0 35px;
  color: var(--ink);
  font-family: var(--serif);
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.05;
}

.story-output > h1:not(:first-child) {
  margin: 38px 0 17px;
  font-family: "Segoe UI Emoji", "Apple Color Emoji", sans-serif;
  font-size: clamp(2.3rem, 4vw, 3.3rem);
  letter-spacing: 0.12em;
  line-height: 1;
}

.story-output p {
  margin-bottom: 1.15em;
  color: #353548;
  font-family: var(--serif);
  font-size: clamp(1rem, 1.4vw, 1.12rem);
  line-height: 1.83;
}

.story-output strong {
  color: var(--purple-dark);
}

.story-output em {
  text-decoration-color: var(--yellow);
  text-decoration-line: underline;
  text-decoration-thickness: 0.22em;
  text-underline-offset: -0.12em;
}

.error-message {
  width: min(420px, 100%);
  margin: 80px auto 0;
  padding: 22px;
  border: 1px solid rgba(255, 123, 104, 0.35);
  border-radius: 16px;
  color: #70413b;
  background: rgba(255, 123, 104, 0.1);
  font-family: var(--sans) !important;
  font-size: 0.92rem !important;
  line-height: 1.6 !important;
  text-align: center;
}

.paper-fold {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #e8e2d7 50%, var(--page) 51%);
}
```

Marked turns the generated Markdown headings, paragraphs, bold text, and italic text into HTML. These selectors decide how that generated HTML looks.

The first H1 is treated as the story title. Later H1 elements are larger emoji scene breaks. The direct-child selector `>` ensures that these rules affect only headings placed immediately inside `story-output`.

The error message uses its own bordered coral box. `paper-fold` is a small gradient triangle placed at the panel's lower-right corner.

## 12. Animations

```css
@keyframes reveal-story {
  from {
    opacity: 0;
    transform: translateY(8px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
```

`@keyframes` defines how an animation changes over time. `reveal-story` fades and lifts the finished story into place. `spin` rotates the loading ring through one complete turn; its `infinite` animation setting in the earlier rule repeats that turn until JavaScript removes the loader.

## 13. Tablet layout

```css
@media (max-width: 980px) {
  .workspace {
    grid-template-columns: 1fr;
  }

  .creator-panel {
    max-width: 680px;
    margin: 0 auto;
  }

  .story-panel {
    width: min(760px, 100%);
    min-height: 600px;
    margin: 0 auto;
  }

  .story-output {
    min-height: 489px;
  }
}
```

A media query applies its rules only when the browser is at or below the specified width. Below 980 pixels, the two-column grid becomes one column. The controls and story panel are centered and allowed to use the available width.

## 14. Phone layout

```css
@media (max-width: 560px) {
  .page-shell {
    padding: 38px 16px;
  }

  #page-title {
    font-size: clamp(2.45rem, 13vw, 3.6rem);
  }

  .highlight {
    white-space: normal;
  }

  .story-panel {
    min-height: 560px;
    border-radius: 20px 20px 20px 6px;
  }

  .story-panel-header {
    min-height: 98px;
    padding: 22px;
  }

  .story-output {
    min-height: 461px;
    padding: 34px 23px;
  }

  .story-output > h1:first-child {
    font-size: 2.25rem;
  }
}
```

The phone layout reduces outer padding, panel size, and title size. It also allows the highlighted heading to wrap onto another line instead of forcing it to stay on one line.

## 15. Reduced-motion preference

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

Some users ask their operating system to reduce movement because animation can be distracting or uncomfortable. This media query respects that preference by making transitions and animations nearly immediate and preventing repeated motion.

`!important` is used here so the accessibility preference overrides animation durations defined elsewhere in the stylesheet.
