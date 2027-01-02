# AstraUI

React UI component library for Next.js, styled with Tailwind CSS v4. The package has no runtime dependencies.
Components so far: [Button](#button), [ButtonGroup](#buttongroup), [ToggleButton](#togglebutton),
[ToggleButtonGroup](#togglebuttongroup), [Checkbox](#checkbox), [Input](#input), [Label](#label), [Spinner](#spinner),
[Alert](#alert), [Divider](#divider), [Card](#card), [Popover](#popover), [ListBox](#listbox), [Select](#select),
[ComboBox](#combobox), [Menu](#menu), [Tooltip](#tooltip), [Disclosure](#disclosure), [Accordion](#accordion),
[Tabs](#tabs), [Toolbar](#toolbar), [Breadcrumb](#breadcrumb), [Pagination](#pagination), [Table](#table),
[Avatar](#avatar), [Badge](#badge), [Chip](#chip), [Skeleton](#skeleton), [ProgressBar](#progressbar),
[Dialog](#dialog), [Drawer](#drawer), [Toast](#toast), [Description](#description), [FieldError](#fielderror),
[Field](#field), [TextArea](#textarea), [InputGroup](#inputgroup), [Fieldset](#fieldset),
[CheckboxGroup](#checkboxgroup), [RadioGroup](#radiogroup), [Switch](#switch).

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

## A whole form

`Field` puts a label, a help text and an error message around an input. Everything works in a native form, so
`FormData`, `required` and a reset need no state:

```tsx
<form onSubmit={save}>
  <Field label="Name" name="name" required />
  <Field as={Select} label="Country" name="country" options={countries} required />
  <Field as={TextArea} label="Details" name="details" rows={3} />
  <RadioGroup legend="Access" name="access" defaultValue="public">
    <Radio value="public">Public</Radio>
    <Radio value="invited">Only with an invitation</Radio>
  </RadioGroup>
  <Checkbox name="terms" required>I accept the terms</Checkbox>
  <Button type="submit">Create</Button>
</form>
```

The browser checks the fields before it sends the form. For errors from your server, use the `error` prop.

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
| `fluid` | boolean: full width of the container | width follows the content |
| `disabled` | boolean, not for links | usable |
| `loading` | boolean, not for links: shows a spinner and ignores clicks | not loading |
| `as` | `"a"`, the Next.js `Link` or another component | `"button"` |
| `className` | your own classes, see below | |

With the default variant and severity, `aria-pressed="true"` or `aria-current="page"` gives the button a tinted
background and a line along its bottom edge. [ToggleButton](#togglebutton) and [Pagination](#pagination) set these automatically.

All other props go to the rendered element. `type` defaults to `"button"` even when you pass `undefined`. Set
`type="submit"` to submit a form. For a button that stays focusable but ignores activation, use `aria-disabled="true"`.

`loading` puts a spinner in place of an SVG icon, or before the text if there is none. Unlike with `disabled`, the
button keeps the keyboard focus. In a form with a single text field, Enter still submits while loading, so check for
that in `onSubmit` if a second submit would do harm:

```tsx
<Button loading={saving} onClick={save}><SaveIcon />Save</Button>
```

## ButtonGroup

Joins buttons into one block with shared corners and a short line between them:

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
To remove the lines between the buttons, use `className="*:after:hidden"`.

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

`size`, `raised`, `rounded`, `iconOnly`, `fluid`, `disabled`, `loading`, `className` and all other props work as for
[Button](#button), except for `as` and `severity`.

Screen readers announce the state through `aria-pressed`. So keep the label the same in both states: "Mute, pressed" is
clear, "Unmute, pressed" is not. For your own look, use `className="aria-pressed:bg-amber-200 aria-pressed:text-amber-950"`.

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
<Checkbox error={accepted ? undefined : "Accept the terms to continue."}>Terms</Checkbox>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `children` | the label | needs an `aria-label` or your own `<label htmlFor>` |
| `description` | help text below the label | no help text |
| `checked` | boolean, if you keep the state yourself | the checkbox keeps the state |
| `defaultChecked` | boolean: checked at the start | not checked |
| `onCheckedChange` | function that gets the new state | |
| `indeterminate` | boolean: shows a dash, for example for "Select all" when only some are selected | check mark or empty |
| `error` | error message below the label, also marks the checkbox as wrong | no message |
| `invalid` | boolean: error color with or without a message | follows `error` |
| `size` | `small`, `large` | normal size |
| `rounded` | boolean: round box | normal radius |
| `icon` | an SVG icon in place of the check mark | check mark |
| `className`, `style` | for the element around box, label and description | |

All other props and the `ref` go to the `<input>`, for example `id`, `name`, `value`, `required` and `disabled`. In
forms it works like any native checkbox.

`indeterminate` only changes the look and what screen readers announce. It stays until you change the prop, and a click
still reports `checked` as usual.

The check mark, or your `icon`, is drawn from left to right when the checkbox gets checked, but not if people prefer reduced
motion. `--astra-checkmark-duration` sets how long that takes, see [Theming](#theming).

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
| `invalid` | boolean: error color for the border and the focus ring | follows the browser, see below |
| `fluid` | boolean: full width of the container | the browser's default width |
| `className` | your own classes, see below | |

All other props and the `ref` go to the `<input>`, for example `type`, `name`, `required`, `disabled` and `readOnly`.
Only the native `size` is not available, set the width with `className="w-80"` instead.

Without `invalid`, the input turns red by itself when the browser finds a mistake, for example after an attempt to send
the form while a `required` input is empty. All fields and their labels do that. To turn it off, set `invalid={false}`.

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

`htmlFor` and the `id` of the input must be the same. If the input or its [InputGroup](#inputgroup) is the next element
after the label, the label also follows its state, without props of its own:

| Input | Label |
| --- | --- |
| `required` | red asterisk, which screen readers skip because they already announce the input as required |
| `invalid`, or the browser found a mistake | error color |
| `disabled` | faded like the input |

With any other element in between, only the connection through `htmlFor` works. To hide the asterisk, use
`className="after:content-none"`. `size` (`small`, `large`) sets the text size, use the same
as for the input. All other props, such as `className` and the `ref`, go to the `<label>`.

## Spinner

Shows that something is loading:

```tsx
<Spinner />
<Spinner size="large" severity="secondary" label="Loading orders" />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `label` | text for screen readers, not visible | `"Loading"` |
| `severity` | as for [Button](#button) | primary color |
| `size` | `small`, `large` | normal size |
| `className` | your own classes, see below, for example `size-10` | |

All other props and the `ref` go to the `<span role="status">`. If the text next to the spinner already says that
something is loading, hide the spinner from screen readers with `aria-hidden`. For a button, use its `loading` prop.

## Alert

A message in the page, for example after saving:

```tsx
<Alert severity="success">Your changes are saved.</Alert>
<Alert severity="danger">
  <strong>Payment failed.</strong> Check your card number.
</Alert>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `severity` | as for [Button](#button), sets color and icon | primary color |
| `icon` | your own SVG icon, `null` for none | icon of the severity |
| `closable` | boolean: close button that hides the alert | no button |
| `onClose` | function: called after a click on the close button | |
| `closeLabel` | name of the close button for screen readers | `"Close"` |
| `className` | your own classes, see below | |

The border follows the text color, so `className="bg-teal-100 text-teal-800"` changes all three.

All other props and the `ref` go to the `<div>`. When an alert appears, screen readers announce `warn` and `danger`
immediately (`role="alert"`) and everything else when they are idle (`role="status"`). For a hint that is always on the
page, set `role="note"`. The icon has no text, so the message itself must say what happened.

A closed alert stays hidden until it is rendered anew. So if you show it from your own state, reset that state in
`onClose`. The close button goes away with the alert, so also move the focus to a useful place there, otherwise keyboard
users start again at the top of the page.

## Divider

A line between two sections, with a label if you like:

```tsx
<Divider />
<Divider>or</Divider>
<div className="flex gap-3">
  Left <Divider orientation="vertical" /> Right
</div>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `orientation` | `horizontal`, `vertical` | `horizontal` |
| `children` | label in the middle of the line | line only |
| `className` | your own classes, see below | |

A vertical divider is as high as the flex or grid row it is in. The divider has no margin, set the distance with `gap` on
the container or with `className="my-4"`. Classes such as `border-dashed` and `border-amber-300` change the line,
`before:hidden` moves the label to the start.

All other props and the `ref` go to the `<div>`. Without a label it has `role="separator"`. With one it does not, because
screen readers would then skip the text.

## Card

Groups a heading, content and actions:

```tsx
<Card title="Free plan" headingLevel={3} actions={<Button>Upgrade</Button>}>
  Up to three projects.
</Card>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `title` | heading of the card | no heading |
| `headingLevel` | `1` to `6`: level in the outline of the page, the look stays the same | `2` |
| `actions` | buttons or links in a row below the content | no row |
| `className` | your own classes, see below, for example `shadow-raised` | |

All other props and the `ref` go to the `<div>`. Only the native `title` is not available. Cards of the same height in a
grid have their actions at the bottom. Padding and spacing of all cards are `--astra-content-padding` and
`--astra-content-gap`.

## Popover

A box next to its trigger, for example for filters or details. The button opens it through its `id`, without any state:

```tsx
<Button popoverTarget="filter">Filter</Button>
<Popover id="filter" aria-label="Filter">
  <Checkbox>Only open tickets</Checkbox>
  <Button popoverTarget="filter" popoverTargetAction="hide">Done</Button>
</Popover>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `id` | the same as `popoverTarget` of the button, required | |
| `placement` | `top`, `bottom`, `left`, `right` | `bottom` |
| `animation` | `fade`, `slide`, `spring`, `reveal`, `none`, see [Animations](#animations) | `fade` |
| `className` | your own classes, see below | |

If there is not enough space on that side, it opens on the opposite one. Escape and a click outside close it, and the
focus goes back to the button. Tab moves from the button into the popover. To start on a field in it, focus that field in
`onToggle`.

All other props and the `ref` go to the `<div popover>`. `ref.current.hidePopover()` closes it from code, `onToggle` tells
you when it opens or closes. React also calls `onToggle` for popovers inside it, so compare `event.target` with
`event.currentTarget` if there are any.

It needs no portal: the browser shows it above everything else, also in an open `<dialog>`. There, Escape closes the
popover first and the dialog the next time. Render it inside the dialog, everything outside is blocked. The position needs
Chrome 133, Firefox 147 or Safari 26.

## ListBox

A list that is always visible, with one or several selected options:

```tsx
const countries = [
  { value: "de", label: "Germany" },
  { value: "gr", label: "Greece", disabled: true },
];

<ListBox aria-label="Country" options={countries} defaultValue="de" />
<ListBox multiple aria-label="Countries" options={countries} value={selected} onValueChange={setSelected} />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `options` | array of `{ value, label, disabled }`, required. Every `value` must be unique | |
| `multiple` | boolean: several options can be selected | one at a time |
| `value` | string or `null`, with `multiple` an array of strings, if you keep the state yourself | the list keeps the state |
| `defaultValue` | same as `value`: selected at the start | none selected |
| `onValueChange` | function that gets the new `value` | |
| `size` | `small`, `large` | normal size |
| `disabled` | boolean | usable |
| `className` | your own classes, see below | |

All other props and the `ref` go to the `<ul role="listbox">`. Give it an `aria-label`.

Arrow keys, Home, End and the first letters of a label move through the list without selecting. Enter or Space selects.
To limit the height, use `className="max-h-60"`, the list then scrolls. For your own look of the selected options, use
`className="[&>[aria-selected=true]]:bg-amber-200"`.

## Select

A button that opens a list to choose from:

```tsx
<Label htmlFor="country">Country</Label>
<Select id="country" name="country" options={countries} placeholder="Choose a country" />

<Select multiple aria-label="Countries" options={countries} value={selected} onValueChange={setSelected} />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `options`, `multiple`, `value`, `defaultValue`, `onValueChange` | as for [ListBox](#listbox) | |
| `placeholder` | text to show while nothing is selected | empty |
| `filter` | boolean: shows a search field above the options | no search field |
| `filterPlaceholder`, `emptyMessage` | text in the empty search field, and text when no option fits | "Search", "No results" |
| `name`, `form`, `required` | as for a native `<select>` | not part of a form |
| `variant`, `size`, `invalid`, `fluid` | as for [Input](#input) | |
| `animation` | `fade`, `slide`, `spring`, `reveal`, `none`, see [Animations](#animations) | `fade` |
| `disabled` | boolean | usable |
| `className` | your own classes for the button, see below | |

All other props and the `ref` go to the `<button>`. Every select needs a [Label](#label) or an `aria-label`. The label
follows `required`, `invalid` and `disabled` as for an input. `<Field as={Select} label="Country" />` connects the two and
adds a help text and an error message, see [Field](#field).

In a form it submits the `value` of every selected option under its `name`, and nothing if none is selected. Without a
`required` value the form is not sent, and the select turns red and gets the focus. It does not show the browser's own
message, so write one next to it if you need it.

Enter, Space and the arrow keys open the list, where the keyboard works as in a [ListBox](#listbox). With `multiple`, the
list stays open after a choice. Escape closes it, in an open dialog too.

For a long list, turn on the search. It shows the options whose label contains the text:

```tsx
<Select filter aria-label="Time zone" options={timeZones} />
```

The search field has the focus as long as the list is open. The arrow keys move through the list, Enter takes the marked
option, which is the first match after typing.

The width does not depend on the selected text. Set it with `className="w-60"` or `fluid`.

## ComboBox

A text field that suggests options while you type:

```tsx
<Label htmlFor="country">Country</Label>
<ComboBox id="country" name="country" options={countries} />

<ComboBox allowCustom aria-label="Tag" options={tags} value={tag} onValueChange={setTag} />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `options` | as for [ListBox](#listbox), required | |
| `value` | string or `null`, if you keep the state yourself | the field keeps the state |
| `defaultValue` | same as `value`: chosen at the start | none chosen |
| `onValueChange` | function that gets the new `value`, or `null` after the text was deleted | |
| `allowCustom` | boolean: other text is allowed too and becomes the `value` | only options |
| `onInputValueChange` | function that gets the text on every keystroke | |
| `filter` | `false`: show all `options`, because they already fit the text | options that contain the text |
| `loading` | boolean: shows `loadingMessage` in the list | not loading |
| `loadingMessage`, `emptyMessage` | text | "Loading…", "No results" |
| `animation` | `fade`, `slide`, `spring`, `reveal`, `none`, see [Animations](#animations) | `fade` |

All other props and the `ref` go to the [Input](#input), for example `size`, `variant`, `invalid`, `required` and
`placeholder`. In a form it submits the `value` of the option under its `name`, not the visible label.

The list opens on typing, on a click and with the arrow keys. Enter takes the marked option, Escape closes the list. On
leaving the field, a text that matches a label is taken, and any other text goes back to the last choice unless
`allowCustom` is set.

To search on a server, load the options yourself and turn off the filter:

```tsx
<ComboBox aria-label="City" filter={false} loading={loading} options={cities} onInputValueChange={search} />
```

The field remembers the label of the chosen option, so later results do not need to contain it. If you set a `value` from
the start, its option must be in the first `options`. Otherwise the field shows the bare `value`.

## Menu

A list of actions that a button opens. As for a [Popover](#popover), the `id` connects the two:

```tsx
<Button popoverTarget="actions" aria-haspopup="menu">Actions</Button>
<Menu id="actions" aria-label="Actions">
  <MenuItem onClick={edit}><EditIcon />Edit</MenuItem>
  <MenuItem as={Link} href="/settings">Settings</MenuItem>
  <hr />
  <MenuItem severity="danger" onClick={remove}>Delete</MenuItem>
</Menu>
```

`Menu` takes the props of [Popover](#popover): `id`, `placement`, `animation` and `className`. Give it an `aria-label`, and
the button `aria-haspopup="menu"`, so that screen readers announce what it opens.

| Prop of `MenuItem` | Values | Without it |
| --- | --- | --- |
| `onClick` | function that runs the action. The menu then closes on its own | |
| `severity` | as for [Button](#button): color of the text | color of normal text |
| `disabled` | boolean, not for links | usable |
| `as` | `"a"`, the Next.js `Link` or another component | `"button"` |
| `className` | your own classes, see below | |

All other props go to the rendered element. An `<hr>` separates groups of items.

The menu opens with the focus on its first item. Arrow keys, Home, End and first letters move between the items. After an
action, Escape or Tab, the focus goes back to the button. For a choice that stays selected, use a [Select](#select).

## Tooltip

A short hint that appears when its trigger has the keyboard focus or the pointer rests on it. `aria-describedby` connects
the two, so screen readers read it out as well:

```tsx
<Button iconOnly aria-label="Copy" aria-describedby="copy-tip"><CopyIcon /></Button>
<Tooltip id="copy-tip">Copies the link to this page</Tooltip>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `id` | the same as `aria-describedby` of the trigger, required | |
| `placement` | `top`, `bottom`, `left`, `right` | `top` |
| `className` | your own classes, see below | |

All other props and the `ref` go to the `<div role="tooltip">`. Any element that can take the focus can be a trigger, and
several can share one tooltip.

Escape hides it, and an open dialog around it stays open. Touch screens have no hover, so do not put anything there that
people need to know. For links or buttons in it, use a [Popover](#popover). A `disabled` button never shows its tooltip,
because it gets neither the focus nor the pointer.

## Disclosure

A section that opens and closes with a click on its title:

```tsx
<Disclosure title="Shipping">Two to three working days.</Disclosure>
<Disclosure title={<h3>Payment</h3>} defaultOpen>Card or invoice.</Disclosure>
<Disclosure title="Details" open={open} onOpenChange={setOpen}>3 items</Disclosure>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `title` | text or elements, required | |
| `open` | boolean, if you keep the state yourself | the section keeps the state |
| `defaultOpen` | boolean: open at the start | closed |
| `onOpenChange` | function that gets the new state | |
| `animation` | `fade`, `slide`, `spring`, `reveal`, `none`, see [Animations](#animations) | that of the `Accordion`, otherwise `reveal` |
| `className` | your own classes, see below | |

It is a native `<details>` element, and all other props go to it. So it works before JavaScript has loaded, and browsers
that support it open the section when their page search finds text inside. Without a click, `onOpenChange` reports
that too. Do not put buttons or links in the title, they would compete with opening the section.

## Accordion

Joins several [Disclosure](#disclosure) sections. Opening one closes the other:

```tsx
<Accordion>
  <Disclosure title="Shipping" defaultOpen>Two to three working days.</Disclosure>
  <Disclosure title="Returns">Within 30 days.</Disclosure>
</Accordion>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `multiple` | boolean: several sections can be open at once | one at a time |
| `animation` | `fade`, `slide`, `spring`, `reveal`, `none`, see [Animations](#animations). A section's own `animation` wins | `reveal` |
| `className` | your own classes, see below | |

All other props go to the `<div>`. Each section keeps its own `open`, `defaultOpen` and `onOpenChange`. A section that
closes because another one opens reports that through its `onOpenChange` too.

## Tabs

Switches between panels that share the same place:

```tsx
<Tabs defaultValue="profile">
  <TabList aria-label="Settings">
    <Tab value="profile">Profile</Tab>
    <Tab value="billing">Billing</Tab>
  </TabList>
  <TabPanel value="profile">Name and picture</TabPanel>
  <TabPanel value="billing">Invoices</TabPanel>
</Tabs>
```

| Prop of `Tabs` | Values | Without it |
| --- | --- | --- |
| `value` | string, if you keep the state yourself | the component keeps the state |
| `defaultValue` | string: tab selected at the start | needs a `value` |
| `onValueChange` | function that gets the new `value` | |
| `variant` | `filled`: tinted list, the selected tab has a background | a line below the selected tab |

`Tab` and `TabPanel` belong together when their `value` is the same. The selected `value` must be one of the tabs,
otherwise the keyboard cannot reach them. A `Tab` can be `disabled`, except while it is selected.

The left and right arrow keys, Home and End select a tab, the Tab key goes on to its panel. Give the `TabList` an
`aria-label`. If the tabs do not fit, the list scrolls.

The line or background of the selected tab slides to the next one, but not if people prefer reduced motion.
`--astra-tab-duration` sets how long that takes, `--astra-tab-indicator` is the color of the background, see
[Theming](#theming). The line has the text color of its tab.

Hidden panels stay on the page, so inputs in them keep their text. All four parts accept `className` and the props of
their element.

## Toolbar

Puts different tools in one bar:

```tsx
<Toolbar aria-label="Text">
  <ToggleButtonGroup multiple aria-label="Format">
    <ToggleButton value="bold">Bold</ToggleButton>
    <ToggleButton value="italic">Italic</ToggleButton>
  </ToggleButtonGroup>
  <Button variant="text">Undo</Button>
</Toolbar>
```

The Tab key stops at the toolbar only once. Inside, the left and right arrow keys, Home and End move between the tools,
also between those in a group. Text fields, radio buttons and selects need the arrow keys themselves. From there, the Tab key
goes on to the next tool.

Give the toolbar an `aria-label`. All props, such as `className` and the `ref`, go to the `<div role="toolbar">`.

## Breadcrumb

Shows the path to the current page:

```tsx
<Breadcrumb>
  <BreadcrumbItem as={Link} href="/">Home</BreadcrumbItem>
  <BreadcrumbItem as={Link} href="/shop">Shop</BreadcrumbItem>
  <BreadcrumbItem>Sneakers</BreadcrumbItem>
</Breadcrumb>
```

| Prop of `BreadcrumbItem` | Values | Without it |
| --- | --- | --- |
| `href` | address of the level | the item is the current page |
| `as` | the Next.js `Link` or another link component | `"a"` |
| `className` | your own classes, see below | |

All other props go to the link, or to the `<span>` of the current page. For a level in between that has no page of its
own, leave out the `href` and set `aria-current={undefined}`.

The props of `Breadcrumb` go to the `<nav>`. Screen readers call it "Breadcrumb", change that with `aria-label`.

## Pagination

Page numbers with arrows to the previous and the next page:

```tsx
<Pagination page={page} pageCount={20} onPageChange={setPage} />
<Pagination page={page} pageCount={20} getHref={(page) => `/orders?page=${page}`} as={Link} />
<Pagination variant="select" page={page} pageCount={20} onPageChange={setPage} />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `page` | number of the current page, starting at 1, required | |
| `pageCount` | how many pages there are, required | |
| `onPageChange` | function that gets the number of the chosen page | needs `getHref` |
| `getHref` | function that returns the address of a page | needs `onPageChange` |
| `as` | with `getHref`: the Next.js `Link` or another link component | `"a"` |
| `size` | `small`, `large` | normal size |
| `variant` | `select`: the pages are options of a [Select](#select), only with `onPageChange` | every page is a button or link |
| `previousLabel`, `nextLabel` | names of the arrows for screen readers | "Previous page", "Next page" |
| `selectLabel` | name of the select for screen readers | "Page" |
| `className` | your own classes, see below | |

The current page is always yours to keep, in a state or in the address. With `getHref` the pages are links, so in a
Server Component you can read the page from the address and load only its data.

From 8 pages on, gaps take the place of the pages far from the current one. All other props go to the `<nav>`. Screen
readers call it "Pagination", change that with `aria-label`.

## Table

A table with a caption and column headers:

```tsx
<Table
  caption="Team"
  columns={[
    { header: "Name", cell: "name", rowHeader: true },
    { header: "Role", cell: "role" },
    { header: "Joined", cell: (person) => person.joined.getFullYear(), className: "text-end" },
  ]}
  rows={people}
  rowKey={(person) => person.id}
  emptyMessage="Nobody has joined yet."
/>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `caption` | title above the table, also its name for screen readers | required |
| `columns` | list of columns, see below | required |
| `rows` | list with one object per row | required |
| `rowKey` | function that returns what identifies a row | required |
| `emptyMessage` | shown when there are no rows | `"No entries"` |
| `size` | `small`, `large` | normal size |
| `className`, `style` | for the element around the table | |

| Column | Values | Without it |
| --- | --- | --- |
| `header` | column header | required |
| `cell` | name of a field, or a function that gets the row and returns the content | required |
| `rowHeader` | boolean: these cells name their row, for example the name of a person | normal cells |
| `className` | your own classes for the header and all cells of the column | |

All other props and the `ref` go to the `<table>`. Give each table one column with `rowHeader`, then screen readers
announce it with every cell of the row.

A table that is wider than its container scrolls sideways. For that it takes the keyboard focus, so that the arrow keys
work too. To hide the caption but keep the name, use `className="[&_caption]:sr-only"`.

## Avatar

A profile picture with initials or an icon in its place:

```tsx
<Avatar src={user.picture} alt="Ada Lovelace">AL</Avatar>
<Avatar rounded alt="Unknown person" />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `alt` | name of the person, or `""` if it is already next to the avatar | required |
| `src` | address of the picture | shows `children` |
| `children` | initials or an SVG icon, also shown when the picture fails to load | person icon |
| `size` | `small`, `large`: as high as a [Button](#button) of the same size | normal size |
| `rounded` | boolean: round avatar | normal radius |
| `className` | your own classes, see below | |

Screen readers announce `alt` as the name in all cases and skip the initials. With `alt=""` they skip the avatar.

## Badge

A count or a status dot, on its own or at the corner of another element:

```tsx
<Badge value={3} severity="danger">
  <Button iconOnly aria-label="Messages, 3 unread"><MailIcon /></Button>
</Badge>
<Badge severity="success" aria-label="Online" />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `value` | number or short text, `0` is shown too | dot |
| `children` | the element to attach the badge to | the badge stands on its own |
| `severity` | `secondary`, `success`, `info`, `warn`, `danger`, `contrast` | primary color |
| `size` | `small`, `large` | normal size |
| `className` | your own classes for the badge, see below | |

All other props and the `ref` go to the badge, not to the element it is attached to.

Screen readers cannot see a dot, and a number alone does not say what it counts. So give the badge an `aria-label`. On
a button, put the count into the button's name as in the example, and add `aria-hidden` to the badge so that it is not
announced twice.

## Chip

A compact keyword or status label, with a remove button if you want one:

```tsx
<Chip severity="success">Active</Chip>
<Chip onRemove={() => removeFilter("react")}>React</Chip>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `severity` | `secondary`, `success`, `info`, `warn`, `danger`, `contrast` | primary color |
| `variant` | `outlined` | filled |
| `size` | `small`, `large` | normal size |
| `rounded` | boolean | normal radius |
| `onRemove` | function: shows a remove button and is called on a click on it | no button |
| `removeLabel` | name of the remove button in your language | `"Remove"` |
| `className` | your own classes, see below | |

The chip does not disappear by itself, take it out of your list in `onRemove`. The remove button goes away with it, so
move the focus to a useful place, otherwise keyboard users start again at the top of the page. Screen readers announce the
button together with the text of the chip, for example "Remove React".

## Skeleton

Keeps the space free while content is loading:

```tsx
<div aria-busy={loading}>
  {loading ? <Skeleton className="h-[3lh]" /> : <p>{text}</p>}
</div>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `className` | the size and your own classes, see below | full width, as high as one line of the text around it |
| `rounded` | boolean, for example for round pictures | normal radius |

Use the size of the content that will follow, so that the page does not jump: `h-[3lh]` for three lines of text,
`size-16` for a picture. Screen readers skip skeletons, so set `aria-busy` on the element that is loading.

## ProgressBar

Shows how far some work is, or only that it is running:

```tsx
<Label htmlFor="upload">Upload</Label>
<ProgressBar id="upload" value={40} />

<ProgressBar aria-label="Searching" />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `value` | number from 0 to `max` | the bar keeps moving, for work of unknown duration |
| `max` | number at which the work is done | `100` |
| `severity` | `secondary`, `success`, `info`, `warn`, `danger`, `contrast` | primary color |
| `size` | `small`, `large` | normal size |
| `className` | your own classes, see below | |

All other props and the `ref` go to the native `<progress>`. It needs a [Label](#label) or an `aria-label`. To change
the color of the bar, use a text color such as `className="text-amber-500"`, `bg-*` changes the background.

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
| `actions` | buttons or links in a row below the content | no row |
| `closeLabel` | name of the close button for screen readers, for example in another language | `Close` |
| `closedby` | `any`: a click outside closes the dialog too, in browsers that support this native attribute | close button and Escape |
| `animation` | `fade`, `slide`, `spring`, `reveal`, `none`, see [Animations](#animations) | `fade` |
| `className` | your own classes, see below | |

All other props and the `ref` go to the native `<dialog>`. Its content only exists while it is open and until the closing
animation is over. So do not clear what it shows when you set `open` to `false`, clear it before you open it again.

At first the dialog itself has the focus, so that screen readers read its title. `autoFocus` on an element inside moves it
there. While the dialog is open, the page behind it cannot be used or scrolled. Afterwards the focus returns to where it
was before.

A submit button in `actions` is outside of the form, so connect the two:

```tsx
<Dialog open={open} onOpenChange={setOpen} title="Edit name" actions={<Button type="submit" form="name">Save</Button>}>
  <form id="name" onSubmit={save}>…</form>
</Dialog>
```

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
| `animation` | `fade`, `slide`, `reveal`, `none`, see [Animations](#animations) | `slide` |
| `open`, `onOpenChange`, `title`, `actions`, `closeLabel`, `className` | as for [Dialog](#dialog) | |

On small screens a strip of the page stays visible next to it. For another width use `className="w-96"`.

## Toast

Short messages at the edge of the screen. Put one `Toaster` into the page, best in `app/layout.tsx`:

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
| `description` | more text or elements below the title | |
| `action` | an element next to the text, for example an "Undo" button | |
| `variant` | `filled`: the color of the severity as background | only the icon and title have the color |
| `severity` | as for [Button](#button), sets color and icon | primary color |
| `duration` | milliseconds until the message hides itself, `Infinity`: it stays until the user closes it | `duration` of the `Toaster` |

`toast` returns a function that removes the message, for example for an "Undo" button in its `action`.

Several messages form a stack with the newest one in front. It opens while the mouse is over it or one of the messages has
the focus, and their time stops. At most three messages are visible, older ones come back when there is room, and their
time stops until then. While a modal dialog is open, the messages move into it, because nothing outside it can be used.
They then start their time again.

| Prop of `Toaster` | Values | Without it |
| --- | --- | --- |
| `position` | `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right` | `bottom-right` |
| `duration` | milliseconds until messages without their own `duration` hide themselves, or `Infinity` | `5000` |
| `aria-label` | name of the area for screen readers | `Notifications` |
| `closeLabel` | name of the close buttons for screen readers | `Close` |
| `className` | your own classes, for example `w-80` for narrower messages | |

Screen readers announce messages without moving the focus. Do not put anything into a message that hides itself that
people can only do there.

## Description

Help text for a field. Connect both with `aria-describedby`, so that screen readers announce the text too:

```tsx
<Label htmlFor="email">Email</Label>
<Input id="email" aria-describedby="email-help" />
<Description id="email-help">We only use it for receipts.</Description>
```

`size` (`small`, `large`) sets the text size, all other props, such as `className` and the `ref`, go to the `<div>`. A
[Checkbox](#checkbox) has its own `description`.

## FieldError

Error message for a field or a group. Connect both with `aria-describedby`, so that screen readers announce the text
too:

```tsx
<Input id="email" aria-label="Email" invalid={Boolean(error)} aria-describedby="email-error" />
<FieldError id="email-error">{error}</FieldError>
```

It renders nothing while there is no message, so `error` can stay empty. To have screen readers announce a message as
soon as it appears, add `role="alert"`. `size` (`small`, `large`) sets the text size, all other props, such as
`className` and the `ref`, go to the `<div>`.

## Field

An [Input](#input), [Select](#select) or other input with [Label](#label), [Description](#description) and
[FieldError](#fielderror), already connected for screen readers:

```tsx
<Field label="Email" type="email" description="We only use it for receipts." error={error} />
<Field as={Select} label="Country" options={countries} />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `as` | the component to use as the input, [TextArea](#textarea), [InputGroup](#inputgroup), [Select](#select) or [ComboBox](#combobox) | `Input` |
| `label` | name above the input | needs an `aria-label` |
| `description` | help text below the input | no help text |
| `error` | error message below the input, also marks the input as wrong | no message |
| `invalid` | boolean: error color with or without a message | follows `error` |
| `size` | `small`, `large`: for the input and all texts around it | normal size |
| `fluid` | boolean: full width of the container | the browser's default width |
| `className`, `style` | for the element around all parts | |

All other props and the `ref` go to the input, for example `variant`, `name` and `required`. The ids are set
for you. If you pass your own `id` or `aria-describedby`, both are kept.

The input is as wide as the field, so set the width there: `className="w-80"`. To style the input, reach it through
`className`: `className="[&_input]:bg-amber-200"`. The space between the parts is `--astra-field-gap`.

## TextArea

A native multi-line text field that looks like an [Input](#input):

```tsx
<TextArea rows={4} aria-label="Message" placeholder="Your message" />
<Field as={TextArea} label="Bio" rows={4} description="Visible on your profile." />
```

`variant`, `size`, `invalid`, `fluid` and `className` work as for the [Input](#input). All other props and the `ref` go
to the `<textarea>`, for example `rows`, `name` and `required`. As the input of a [Field](#field), it gets a
label, a help text and an error message.

To let it grow with the text, use `className="field-sizing-content"`, to fix its size `className="resize-none"`.

## InputGroup

An [Input](#input) with text, an icon or a [Button](#button) joined to it:

```tsx
<InputGroup after="€" type="number" aria-label="Price in euros" />
<InputGroup before="https://" after={<Button>Copy</Button>} aria-label="Website" />
<Field as={InputGroup} label="Price in euros" after="€" error={error} />
```

| Prop | Values | Without it |
| --- | --- | --- |
| `before`, `after` | text, an SVG icon or a `Button` | nothing on that side |
| `size` | `small`, `large`: for the input and its text. A `Button` needs the same `size` | normal size |
| `fluid` | boolean: full width of the container | the browser's default width |
| `className`, `style` | for the element around all parts | |

All other props and the `ref` go to the `Input`. Screen readers do not announce the text together with the input, so
name a unit in the label as well. As the input of a [Field](#field), the group gets a label, a help text and an
error message.

## Fieldset

Groups related fields under one legend and disables them together:

```tsx
<Fieldset legend="Address" description="We send the invoice here." disabled={saving}>
  <Field label="Street" />
  <Field label="City" />
</Fieldset>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `legend` | name of the group | needs an `aria-label` |
| `description` | help text below the legend | no help text |
| `error` | error message for the whole group below its fields | no message |
| `invalid` | boolean: legend in the error color with or without a message | follows `error` |
| `size` | `small`, `large`: for legend, help text and error message, the fields keep their own | normal size |
| `disabled` | boolean: disables everything in it, a field cannot opt out | usable |
| `className` | your own classes, see below | |

All other props and the `ref` go to the `<fieldset>`. `invalid` and `error` do not mark the fields themselves, so set
`invalid` on those that are wrong.

It has no border of its own. To add one, use `className="rounded-content border border-content-border p-4"`, and reach
the legend with `className="[&>legend]:text-heading-5"`. The space between the fields is `--astra-fieldset-gap`.

## CheckboxGroup

Groups several [Checkboxes](#checkbox) under one legend and keeps their values as a list:

```tsx
<CheckboxGroup legend="Topics" name="topics" defaultValue={["news"]} required>
  <Checkbox value="news">News</Checkbox>
  <Checkbox value="offers">Offers</Checkbox>
</CheckboxGroup>

<CheckboxGroup legend="Days" value={days} onValueChange={setDays} error={error}>…</CheckboxGroup>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `value` | array of strings, if you keep the state yourself | the group keeps the state |
| `defaultValue` | same as `value`: checked at the start | none checked |
| `onValueChange` | function that gets the new `value` | |
| `required` | boolean: at least one must be checked before the form can be sent | can stay empty |
| `name`, `size`, `invalid` | as for [Checkbox](#checkbox), apply to all checkboxes in the group | each checkbox decides |
| `legend`, `description`, `error`, `disabled`, `className` | as for [Fieldset](#fieldset) | |

Every checkbox needs its own `value`. The group then decides whether it is checked, and the checkbox's own `checked` and
`defaultChecked` do nothing. A checkbox without a `value`, for example "Select all", is not part of the list. Its own
`name`, `size` and `invalid` win over the group's. The `size` of the group also applies to its legend and texts. `error`
marks all checkboxes as wrong.

To put the checkboxes side by side, wrap them in `<div className="flex gap-4">`. All other props and the `ref` go to
the `<fieldset>`.

## RadioGroup

Exactly one of several options, made of native radio buttons:

```tsx
<RadioGroup legend="Plan" name="plan" defaultValue="free">
  <Radio value="free">Free</Radio>
  <Radio value="team" description="Up to ten people">Team</Radio>
</RadioGroup>

<RadioGroup legend="Shipping" value={shipping} onValueChange={setShipping}>…</RadioGroup>
```

| Prop of `RadioGroup` | Values | Without it |
| --- | --- | --- |
| `value` | string or `null` for none, if you keep the state yourself | the group keeps the state |
| `defaultValue` | string: chosen at the start | none chosen |
| `onValueChange` | function that gets the new `value` | |
| `required` | boolean: an option must be chosen before the form can be sent | can stay empty |
| `name` | name in forms | a generated name, which is sent as well |
| `size` | `small`, `large`: for the legend, the texts and all options without a `size` of their own | normal size |
| `legend`, `description`, `error`, `invalid`, `disabled`, `className` | as for [Fieldset](#fieldset), `invalid` also for the options | |

| Prop of `Radio` | Values | Without it |
| --- | --- | --- |
| `value` | string, required | |
| `children` | the label | needs an `aria-label` or your own `<label htmlFor>` |
| `description` | help text below the label | no help text |
| `size`, `disabled` | as for [Checkbox](#checkbox) | |
| `className`, `style` | for the element around button, label and description | |

All other props and the `ref` go to the `<fieldset>` or the `<input>`. The Tab key reaches the group once, the arrow keys
then choose an option. To put the options side by side, wrap them in `<div className="flex gap-4">`.

## Switch

Turns a setting on or off right away:

```tsx
<Switch defaultChecked>Notifications</Switch>
<Switch checked={online} onCheckedChange={setOnline} description="Others can see it.">Online</Switch>
```

| Prop | Values | Without it |
| --- | --- | --- |
| `children` | the label | needs an `aria-label` or your own `<label htmlFor>` |
| `description` | help text below the label | no help text |
| `checked` | boolean, if you keep the state yourself | the switch keeps the state |
| `defaultChecked` | boolean: on at the start | off |
| `onCheckedChange` | function that gets the new state | |
| `error`, `invalid` | as for [Checkbox](#checkbox) | |
| `size` | `small`, `large` | normal size |
| `className`, `style` | for the element around switch, label and description | |

All other props and the `ref` go to the `<input>`, for example `id`, `name` and `disabled`. It is a native checkbox that
screen readers announce as a switch. If the choice only counts once a form is sent, use a [Checkbox](#checkbox).

To style the track, reach it through `className`: `className="[&_input]:checked:bg-amber-200"`, the thumb with
`[&_svg]:text-amber-700`.

## Your own classes

Every component accepts `className`. If your class and the component set the same property, yours wins:

```tsx
<Button className="bg-amber-200 text-amber-950 hover:bg-amber-300">Save</Button>
```

This includes states: with `bg-amber-200` alone, the color stays the same on hover. It works for Tailwind utilities and
for unlayered CSS, but not for classes you define in `@layer components`.

## Animations

Dialogs, drawers, popovers, menus and the lists of `Select` and `ComboBox` take the prop `animation`. They close with the same
animation backwards:

| Value | [Dialog](#dialog) | [Drawer](#drawer) | [Popover](#popover), [Menu](#menu), [Select](#select), [ComboBox](#combobox) |
| --- | --- | --- | --- |
| `fade` | fades in | fades in | fades in |
| `slide` | fades in and moves up a little | comes in from its edge | fades in and moves away from the trigger a little |
| `spring` | like `slide`, but overshoots a little while it opens | not available, it would leave a gap at the edge | like `slide`, but overshoots a little while it opens |
| `reveal` | unrolls from the middle | unrolls from its edge | unrolls from the trigger |
| `none` | there at once | there at once | there at once |

If people prefer reduced motion in their system settings, all of them except `none` only fade. Firefox and Safari cannot keep a
closing popover above the page yet. There, a popover, menu or list animates only when it opens.

Duration and distance are variables, see [Theming](#theming): `--astra-dialog-duration` and `--astra-dialog-slide` for
dialogs and drawers, `--astra-overlay-duration` and `--astra-overlay-slide` for the others. `spring` opens with `--astra-spring-duration` and
`--astra-spring-easing`. `reveal` cuts off everything that is further than `--astra-reveal-margin` outside of the box, so
raise it if you use a very large shadow.

The sections of a [Disclosure](#disclosure) or an [Accordion](#accordion) take the same values. There, the height always moves
along, so that nothing below jumps:

| Value | Content |
| --- | --- |
| `fade` | fades in |
| `slide` | comes out from under the title |
| `spring` | fades in, comes down and overshoots a little while it opens |
| `reveal` | stays where it is and is uncovered from the top |
| `none` | there at once |

With reduced motion, the content fades in and the height changes at once. `--astra-disclosure-duration` sets how long it takes,
for an opening `spring` it is `--astra-spring-duration`.

To see the closing animation of a dialog, keep it in the page and only change `open`. `{open && <Dialog open … />}` removes it
at once.

## Theming

Colors, font sizes, control sizes and border radius are CSS variables. All of them, with their defaults, are in [`theme.css`](theme.css).
To change the brand color for actions, selections, focus rings and other components together, override the primary palette:

```css
:root {
  --astra-primary-50: var(--color-teal-50);
  --astra-primary-100: var(--color-teal-100);
  --astra-primary-200: var(--color-teal-200);
  --astra-primary-300: var(--color-teal-300);
  --astra-primary-400: var(--color-teal-400);
  --astra-primary-500: var(--color-teal-500);
  --astra-primary-600: var(--color-teal-600);
  --astra-primary-700: var(--color-teal-700);
  --astra-primary-800: var(--color-teal-800);
  --astra-primary-900: var(--color-teal-900);
  --astra-primary-950: var(--color-teal-950);
  --astra-radius-control: 9999px;
}

/* Start one shade darker for white text on teal in light mode. */
:root:not(.dark) {
  --astra-primary-action: var(--astra-primary-700);
  --astra-primary-action-hover: var(--astra-primary-800);
  --astra-primary-action-active: var(--astra-primary-900);
}
```

A value set only on `:root` applies to dark mode too. To customize just the filled primary button, set
`--astra-primary-action`, `--astra-primary-action-contrast` and the hover and active colors above.
Selections use `--astra-highlight` and `--astra-highlight-contrast`. The line on selected buttons uses
`--astra-highlight-indicator`. Input fields use `--astra-control-border` and `--astra-control-border-hover`.
Checkboxes, radio buttons and switches use `--astra-choice-border` and `--astra-choice-border-hover`.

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
