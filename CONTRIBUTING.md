# Component rules

These rules apply to every AstraUI component.

- **API:** The same thing has the same name in every component, for example the props `variant`, `size` and `severity`,
  as in PrimeReact.
- **Styling:** Use only the `--astra-*` variables or the theme utilities built on them (`bg-primary`, `rounded-control`),
  no fixed values. If a value is missing, add a variable to `theme.css`.
- **Customizing:** Every component accepts `className` and adds it to its own classes, never replaces them. If both set
  the same property, the user's class must win. For that, write every class of the component with the prefix `astra:`,
  before any other variant: `astra:bg-primary astra:hover:bg-primary-hover`. A plain `bg-primary` can beat a user's
  `bg-amber-200`, because Tailwind sorts the generated CSS itself.
- **Accessibility:** Keyboard operation, ARIA and a visible focus are mandatory.
- **Server Components:** `"use client"` only where it is really needed, that is for state, effects, browser APIs or
  event handlers of the component's own. Passing on an `onClick` prop does not need it.
- **Dependencies:** No UI libraries other than Tailwind. Do not copy PrimeReact code: its license forbids
  redistribution as a component library.

A component is done when it has tests, an example in `playground/` and its own pull request.

Put every playground example in `<Example page="<name>" title="…">`. It shows the code of the example below it, read from
the page itself.

## Folder structure

This structure is a proposal and can still change.

```
src/
  components/
    button/
      button.tsx
      button.types.ts
      button.test.tsx
      index.ts
  hooks/       shared hooks
  utils/       shared helpers
  types/       only types shared by several components, such as Size and Severity
  index.ts     everything the package exports
theme.css
playground/    one preview page per component: app/<name>/page.tsx
```

- **Types:** Props live next to the component and are exported, so that users can import `ButtonProps`.
- **Public API:** Only what is exported from `src/index.ts` is public. Hooks and helpers stay internal.
- **File names:** kebab-case, for example `date-picker.tsx`.
- **Empty folders:** Create `hooks` and `utils` only when something goes into them.
