# AstraUI

React UI component library for Next.js, styled with Tailwind CSS v4. The package has no runtime dependencies.
Components so far: [Button](#button), [ButtonGroup](#buttongroup), [ToggleButton](#togglebutton),
[ToggleButtonGroup](#togglebuttongroup), [Checkbox](#checkbox), [Input](#input), [Label](#label),
[Dialog](#dialog), [Drawer](#drawer), [Toast](#toast).

## Use it in a Next.js project

The package is not on npm yet. Until then, install it from a local checkout: run `npm install && npm pack` here,
then in your project:

```bash
npm install ../AstraUI/astraui-0.1.0.tgz
```

Load the theme in `app/globals.css`:

```css
@import "tailwindcss";
@import "astraui/theme.css";
```

Components are imported from the package:

```tsx
import { Button } from "astraui";
```

## Button

```tsx
<Button>Save</Button>
<Button severity="danger" variant="outlined" size="small">Delete</Button>
<Button iconOnly rounded aria-label="Search"><SearchIcon /></Button>
<Button as={Link} href="/docs" variant="link">Docs</Button>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `severity` | `secondary`, `success`, `info`, `warn`, `danger`, `contrast` | primary color |
| `variant` | `outlined`, `text`, `link` | filled |
| `size` | `small`, `large` | normal size |
| `raised`, `rounded` | boolean | no shadow, normal radius |
| `iconOnly` | boolean, needs an `aria-label` | width follows the content |
| `disabled` | boolean, not for links | usable |
| `loading` | boolean, not for links: shows a spinner and ignores clicks | not loading |
| `as` | `"a"`, the Next.js `Link` or another component | `"button"` |
| `className` | your own classes, see below | |

All other props go to the rendered element. `type` defaults to `"button"` even when you pass `undefined`. Set
`type="submit"` to submit a form. For a button that stays focusable but ignores activation, use `aria-disabled="true"`.

`loading` puts a spinner in place of an SVG icon, or before the text if there is none. Unlike with `disabled`, the
button keeps the keyboard focus. In a form with a single text field, Enter still submits while loading, so check for
that in `onSubmit` if a second submit would do harm:

```tsx
<Button loading={saving} onClick={save}><SaveIcon />Save</Button>
```

## ButtonGroup

Joins buttons into one block with shared corners and a line between them:

```tsx
<ButtonGroup aria-label="Document" severity="secondary" size="small">
  <Button>Save</Button>
  <Button>Copy</Button>
  <Button severity="danger">Delete</Button>
</ButtonGroup>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `orientation` | `horizontal`, `vertical` | `horizontal` |
| `fluid` | boolean: full width of the container | width follows the buttons |
| `variant`, `severity`, `size`, `raised`, `rounded`, `disabled` | as for [Button](#button), apply to all buttons in the group | each button decides |
| `className` | your own classes, see below | |

A button's own props win over the group's, so `disabled={false}` keeps one button usable in a disabled group. The group
only hands its props to a `Button` that is a direct child, not to one inside a fragment or your own component, and
`disabled` does not reach links. A custom `as` component with an `href` prop is treated as a link. Other custom
components should forward `type` and `disabled` to their button.

All other props go to the `<div role="group">`. Give it an `aria-label`, so that screen readers can name the group.
To remove the lines between the buttons, use `className="*:border-transparent"` (not for outlined buttons, it also
removes their outer border).

## ToggleButton

A button that stays pressed until the next click, for example for "Like" or "Mute":

```tsx
<ToggleButton defaultPressed>Like</ToggleButton>
<ToggleButton pressed={muted} onPressedChange={setMuted}>Mute</ToggleButton>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `pressed` | boolean, if you keep the state yourself | the button keeps the state |
| `defaultPressed` | boolean: pressed at the start | not pressed |
| `onPressedChange` | function that gets the new state | |
| `variant` | `outlined`, `text`: look while not pressed | filled |
| `value` | string, names the button in a [ToggleButtonGroup](#togglebuttongroup) | not part of the group's selection |

`size`, `raised`, `rounded`, `iconOnly`, `disabled`, `loading`, `className` and all other props work as for
[Button](#button), except for `as` and `severity`.

Screen readers announce the state through `aria-pressed`. So keep the label the same in both states: "Mute, pressed" is
clear, "Unmute, pressed" is not. For your own look of the pressed button, use `className="aria-pressed:bg-amber-200"`.

## ToggleButtonGroup

Joins toggle buttons into one block and keeps track of which ones are pressed:

```tsx
<ToggleButtonGroup defaultValue="left" allowEmpty={false} aria-label="Text alignment">
  <ToggleButton value="left">Left</ToggleButton>
  <ToggleButton value="center">Center</ToggleButton>
</ToggleButtonGroup>

<ToggleButtonGroup multiple value={formats} onValueChange={setFormats} aria-label="Format">
  <ToggleButton value="bold">Bold</ToggleButton>
  <ToggleButton value="italic">Italic</ToggleButton>
</ToggleButtonGroup>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `multiple` | boolean: several buttons can be pressed at once | one at a time |
| `value` | string or `null`, with `multiple` an array of strings, if you keep the state yourself | the group keeps the state |
| `defaultValue` | same as `value`: pressed at the start | none pressed |
| `onValueChange` | function that gets the new `value` | |
| `allowEmpty` | `false`: the last pressed button stays pressed | all can be released |
| `orientation`, `fluid`, `className` | as for [ButtonGroup](#buttongroup) | |
| `variant`, `size`, `raised`, `rounded`, `disabled` | as for [ToggleButton](#togglebutton), apply to all buttons in the group | each button decides |

Every button needs its own `value`. The group then decides whether it is pressed, and the button's own `pressed`,
`defaultPressed` and `onPressedChange` do nothing. As in a ButtonGroup, a button's own look and `disabled` win over the
group's. The group needs an `aria-label` too.

When an uncontrolled group switches from multiple to single selection, it keeps the first selected value and drops the rest.

## Checkbox

A native checkbox with its label:

```tsx
<Checkbox defaultChecked>Newsletter</Checkbox>
<Checkbox checked={muted} onCheckedChange={setMuted}>Mute</Checkbox>
<Checkbox invalid={!accepted} description="Accept the terms to continue.">Terms</Checkbox>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `children` | the label | needs an `aria-label` or your own `<label htmlFor>` |
| `description` | help text below the label | no help text |
| `checked` | boolean, if you keep the state yourself | the checkbox keeps the state |
| `defaultChecked` | boolean: checked at the start | not checked |
| `onCheckedChange` | function that gets the new state | |
| `indeterminate` | boolean: shows a dash, for example for "Select all" when only some are selected | check mark or empty |
| `invalid` | boolean: error color for the box and the description | |
| `size` | `small`, `large` | normal size |
| `rounded` | boolean: round box | normal radius |
| `icon` | an SVG icon in place of the check mark | check mark |
| `className`, `style` | for the element around box, label and description | |

All other props and the `ref` go to the `<input>`, for example `id`, `name`, `value`, `required` and `disabled`. In
forms it works like any native checkbox.

`indeterminate` only changes the look and what screen readers announce. It stays until you change the prop, and a click
still reports `checked` as usual.

To style the box, reach it through `className`: `className="[&_input]:checked:bg-amber-200"`.

## Input

A native text field:

```tsx
<Label htmlFor="name">Name</Label>
<Input id="name" placeholder="Enter your name" />

<Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} aria-label="Email" />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `variant` | `filled`: tinted background | background of the page |
| `size` | `small`, `large`: as high as a [Button](#button) of the same size | normal size |
| `invalid` | boolean: error color for the border and the focus ring | |
| `fluid` | boolean: full width of the container | the browser's default width |
| `className` | your own classes, see below | |

All other props and the `ref` go to the `<input>`, for example `type`, `name`, `required`, `disabled` and `readOnly`.
Only the native `size` is not available, set the width with `className="w-80"` instead.

Every input needs a [Label](#label) or an `aria-label`, a placeholder does not replace them. To have screen readers announce
an error text too, connect it with `aria-describedby`:

```tsx
<Input invalid aria-label="Email" aria-describedby="email-error" />
<span id="email-error">Enter a complete email address.</span>
```

## Label

Names an [Input](#input). A click on it focuses the input:

```tsx
<div className="flex flex-col gap-1">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" required />
</div>
```

`htmlFor` and the `id` of the input must be the same. If the input is the next element after the label, the label also
follows its state, without props of its own:

| Input | Label |
| --- | --- |
| `required` | red asterisk, which screen readers skip because they already announce the input as required |
| `invalid` | error color |
| `disabled` | faded like the input |

With another element in between, only the connection through `htmlFor` works. To hide the asterisk, use
`className="after:content-none"`. All props, such as `className` and the `ref`, go to the `<label>`.

## Dialog

A modal window over the page. You keep the state, the dialog tells you when the user wants to close it:

```tsx
const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Edit name</Button>
<Dialog open={open} onOpenChange={setOpen} title="Edit name">
  <Input aria-label="Name" autoFocus />
</Dialog>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `open` | boolean, required | |
| `onOpenChange` | function that gets `false` when the user wants to close it, required | |
| `title` | heading, also the name for screen readers | needs an `aria-label` |
| `closeLabel` | name of the close button for screen readers, for example in another language | `Close` |
| `closedby` | `any`: a click outside closes the dialog too, in browsers that support this native attribute | close button and Escape |
| `className` | your own classes, see below | |

All other props and the `ref` go to the native `<dialog>`. Its content only exists while it is open.

At first the dialog itself has the focus, so that screen readers read its title. `autoFocus` on an element inside moves it
there. While the dialog is open, the page behind it cannot be used or scrolled. Afterwards the focus returns to where it
was before.

To keep the dialog open, for example because of unsaved changes, do not set `open` to `false` in `onOpenChange`. For an
important question, use `role="alertdialog"` and connect the text with `aria-describedby`.

An open native popover inside the dialog closes first on Escape. If something of your own inside uses Escape, call
`event.preventDefault()` in its `onKeyDown`, and the dialog stays open. Do not render overlays for the dialog into
`document.body`, they would be behind it.

For another width use `className="w-160"`, for another backdrop `className="backdrop:bg-black/20"`.

## Drawer

A panel that slides in from the side, with the focus, Escape and scrolling behavior of the [Dialog](#dialog):

```tsx
<Button onClick={() => setOpen(true)}>Filter</Button>
<Drawer open={open} onOpenChange={setOpen} position="right" title="Filter">
  <Checkbox>In stock</Checkbox>
</Drawer>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `position` | `left`, `right`: side of the screen | `left` |
| `closedby` | `closerequest`: a click outside does not close it | a click outside closes it, in browsers that support this native attribute |
| `open`, `onOpenChange`, `title`, `closeLabel`, `className` | as for [Dialog](#dialog) | |

On small screens a strip of the page stays visible next to it. For another width use `className="w-96"`.

## Toast

Short messages in the corner of the screen. Put one `Toaster` into the page, best in `app/layout.tsx`:

```tsx
<body>
  {children}
  <Toaster />
</body>
```

Then call `toast` from any event handler or effect in a Client Component:

```tsx
toast({ title: "Saved", severity: "success" });
```

| Option | Values | Without it |
| --- | --- | --- |
| `title` | text, required | |
| `description` | more text or elements such as a button below the title | |
| `severity` | as for [Button](#button) | primary color |
| `duration` | milliseconds until the message hides itself, `Infinity`: it stays until the user closes it | `5000` |

`toast` returns a function that removes the message, for example for an "Undo" button inside it.

At most three messages are visible, the others wait until there is room. Their time only starts then. It stops while
the mouse is over the messages or one of them has the keyboard focus. While a modal dialog is open, the messages move into
it, because nothing outside it can be used. They then start their time again.

| Prop of `Toaster` | Values | Without it |
| --- | --- | --- |
| `aria-label` | name of the area for screen readers | `Notifications` |
| `closeLabel` | name of the close buttons for screen readers | `Close` |
| `className` | your own classes, for example `top-5 bottom-auto` for the upper corner | |

Screen readers announce messages without moving the focus. Do not put anything into a message that hides itself that
people can only do there.

## Your own classes

Every component accepts `className`. If your class and the component set the same property, yours wins:

```tsx
<Button className="bg-amber-200 hover:bg-amber-300">Save</Button>
```

This includes states: with `bg-amber-200` alone, the color stays the same on hover. It works for Tailwind utilities and
for unlayered CSS, but not for classes you define in `@layer components`.

## Theming

Colors, font sizes, control sizes and border radius are CSS variables. All of them, with their defaults, are in [`theme.css`](theme.css).
Override them in your own CSS:

```css
:root {
  --astra-primary: var(--color-teal-200);
  --astra-primary-hover: var(--color-teal-300);
  --astra-primary-active: var(--color-teal-400);
  --astra-primary-contrast: var(--color-teal-950);
  --astra-primary-text: var(--color-teal-800); /* outlined, text and link buttons */
  --astra-radius-control: 9999px;
}

.dark {
  --astra-primary: var(--color-teal-200);
  --astra-primary-hover: var(--color-teal-100);
  --astra-primary-active: var(--color-teal-50);
  --astra-primary-text: var(--color-teal-300);
}
```

A value set only on `:root` applies to dark mode too.

Dark mode is on when `<html>` has the class `dark`. To make Tailwind's own `dark:` classes in your project follow it,
add `@custom-variant dark (&:where(.dark, .dark *));` to your CSS.

The theme also adds Tailwind utilities such as `bg-primary`, `text-content-muted` and `rounded-control`.

For text there are `text-body-sm`, `text-body` and `text-body-lg`, for headings `text-heading-1` to `text-heading-6`.
They set font size and line height, headings also the weight. Plain `<h1>` or `<p>` elements are not changed.

## Develop

```bash
npm install
npm run dev       # playground on http://localhost:3000
npm run watch     # rebuild the package on change in a second terminal
npm test          # Vitest component tests

npx playwright install chromium --only-shell  # once per Playwright browser version
npm run test:e2e  # build the package and playground, then run Playwright in Chromium
npm run check     # types, lint, Vitest, both builds and Playwright
```

Playwright starts and stops the production playground on `127.0.0.1:3100`. Keep that port free during tests.
To repeat the browser tests against the last build, run `npx playwright test -c playground/playwright.config.ts`.

| Path | Purpose |
| --- | --- |
| `src/components/<name>/` | One folder per component: code, types, tests and `index.ts` |
| `src/types/` | Types shared by several components |
| `src/index.ts` | Public API |
| `theme.css` | CSS variables and their Tailwind utilities |
| `playground/` | Next.js app to look at components while developing, not part of the package |
| `playground/e2e/` | Playwright tests for keyboard interaction and responsive layouts |

Rules for components and the folder structure are in [CONTRIBUTING.md](CONTRIBUTING.md).
