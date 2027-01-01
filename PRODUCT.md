# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Any developer who builds a Next.js app with Tailwind CSS. They do not know the project: they find AstraUI, compare it with
other component libraries and install it from npm. Their job is to build forms, dashboards and other app screens from
ready components and to adapt those to their own design. When two goals conflict, their needs decide.

## Product Purpose

AstraUI is a React component library for Next.js, styled with Tailwind CSS v4. The next goal is a public npm release. It
succeeds when people who do not know the project can install it under a clear license and trust the API enough to build on
it.

## Positioning

Undecided: why someone should choose AstraUI over PrimeReact, HeroUI or shadcn/ui. Do not write such a claim for public
pages before it is decided. What the code already does is listed under Capabilities and Constraints.

## Operating Context

- Developers import the components from `astraui` and the theme from `astraui/theme.css` into their own Next.js project.
- They adapt it in two ways: `--astra-*` variables for the whole theme, `className` for a single component.
- `README.md` is the only documentation for users. The playground is a preview during development, not part of the package.

## Capabilities and Constraints

- Peer dependencies: React 19 or later and Tailwind CSS 4 or later. No runtime dependencies and no other UI libraries.
- A Tailwind class in `className` wins over the component's own class for the same property.
- Fields work in a native form: `FormData`, `required` and reset need no state.
- Dark mode is on when `<html>` has the class `dark`.
- Components are Server Components unless they need state, effects, browser APIs or event handlers of their own.
- The same thing has the same prop name in every component, as in PrimeReact: `variant`, `size`, `severity`. PrimeReact code
  must not be copied, its license forbids that.
- The browser tests run only in Chromium. In Firefox and Safari, popovers, menus and lists animate only when they open.
- The rules for components are in `CONTRIBUTING.md`.

Open before the npm release:

- The license. The repository has no `LICENSE` file and `package.json` has no `license` field.
- The positioning, see above.

## Brand Commitments

- The name AstraUI is final.
- The public API and the default look in `theme.css` are not final and may still change.

## Evidence on Hand

- `README.md`: examples and prop tables for the components.
- `playground/app/`: one page per component, plus a whole form (`form/`) and a whole dashboard (`dashboard/`).
- There are no users, testimonials, download numbers, benchmarks or case studies yet. Do not invent any.

## Product Principles

1. **Make sense to a stranger.** Someone who has never seen the project must understand a component from its name, its props
   and its example.
2. **Same thing, same name.** What a developer learns from one component holds for all others.
3. **The developer has the last word.** Their classes and theme variables win over the defaults.
4. **Accessible without extra work.** What a component can do for accessibility itself is not left to the developer.
5. **Only promise what is there.** Public pages show what works today, including known limits.

## Accessibility & Inclusion

Keyboard operation, ARIA and a visible focus are mandatory for every component. Moving animations respect the reduced motion
setting, except the spinner, which keeps turning. AstraUI does not claim a formal standard such as WCAG 2.2 AA.
