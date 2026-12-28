# AstraUI

UI components for Next.js, built with Tailwind CSS v4. Like PrimeReact's Tailwind version, components are
copied into your project with the shadcn CLI, so you own the code. There are no components yet, only the foundation.

## Develop

Requires Node.js 22.18 or newer.

```bash
npm install
npm run dev        # theme preview at http://localhost:3000
npm run build      # registry to public/r, then the Next.js build
npm test
npm run lint
npm run typecheck
```

| Path | Purpose |
| --- | --- |
| `app/astraui.css` | Design tokens and dark mode, shipped to users |
| `lib/utils.ts` | `cn` class name helper, shipped to users |
| `registry.json` | What the shadcn CLI can install |
| `app/` (rest) | Preview site |

## Use in a Next.js project

The site is not deployed yet. To try it locally, run `npm run build && npm start` here, then in your project:

```bash
npx shadcn@latest init http://localhost:3000/r/theme.json
```

Remove the `body` styles that `create-next-app` puts in `globals.css`, because they override the theme.
Dark mode is on when `<html>` has the class `dark`.

The utilities (`bg-primary`, `text-muted-color`, `border-surface`, `rounded-border`, ...) come from
[tailwindcss-primeui](https://github.com/primefaces/tailwindcss-primeui) (MIT).

## Add a component

1. Create `components/ui/<name>.tsx`. Style it with the utilities above and accept `className` through `cn`.
2. Add it to `registry.json` as `registry:ui` with its `dependencies`.
3. Show it on the preview site.

Do not depend on `primereact`, `@primereact/*`, `@primeuix/*` or `@primeicons/*`, and do not copy their code.
Since v11 their license forbids redistribution as a component library.
