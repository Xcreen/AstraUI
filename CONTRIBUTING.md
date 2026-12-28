# Component rules

These rules apply to every AstraUI component.

- **API:** The same thing has the same name in every component, for example the props `variant`, `size` and `severity`,
  as in PrimeReact.
- **Styling:** Use only the `--astra-*` variables or the theme utilities built on them (`bg-primary`, `rounded-control`),
  no fixed values. If a value is missing, add a variable to `theme.css`.
- **Customizing:** Every component accepts `className` and adds it to its own classes, never replaces them. If both set
  the same property, the user's class must win. The order inside `className` does not ensure that: Tailwind sorts the
  generated CSS itself, so a user's `bg-amber-200` loses against a plain `bg-primary`.
- **Accessibility:** Keyboard operation, ARIA and a visible focus are mandatory.
- **Server Components:** `"use client"` only where it is really needed, that is for state, effects, browser APIs or
  event handlers of the component's own. Passing on an `onClick` prop does not need it.
- **Dependencies:** No UI libraries other than Tailwind. Do not copy PrimeReact code: its license forbids
  redistribution as a component library.

A component is done when it has tests, an example in `playground/` and its own pull request.
