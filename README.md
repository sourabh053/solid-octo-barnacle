# Sourabh Thakur — Portfolio

Personal portfolio built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Run locally

```sh
nvm use        # Node version from .nvmrc
npm install
npm run dev    # http://localhost:4321
```

## Build

```sh
npm run build    # output in dist/
npm run preview
npm run check    # type-check .astro and .ts files
npm run format   # format with Prettier
npm run ci       # format check + type check + build (what CI runs)
```

## Structure

```text
src/
├── components/   # page sections (Header, About, Experience, ...)
├── data/         # site content (profile.ts)
├── lib/          # small helpers (url.ts)
├── layouts/      # base HTML layout
├── pages/        # routes
└── styles/       # global CSS (Tailwind)
```

## Editing content

All text on the site comes from [`src/data/profile.ts`](src/data/profile.ts). Edit that file; no component changes are needed.

| Export       | Shows up in                                 |
| ------------ | ------------------------------------------- |
| `profile`    | Hero, About, Contact, page title, footer    |
| `experience` | Experience timeline, in the order listed    |
| `skills`     | Skills section, one row per group           |
| `education`  | Education section                           |
| `projects`   | Projects grid; `href` makes the name a link |

A section with an empty list shows a "coming soon" line. Social icons appear for links labelled `GitHub`, `LinkedIn` or `X`.

Example entry:

```ts
export const experience: Job[] = [
	{
		company: 'Acme',
		title: 'Software Engineer',
		start: 'Jan 2024',
		end: 'Present',
		points: ['Built X', 'Improved Y by 30%'],
	},
];
```

Run `npm run check` after editing; it catches missing or misspelled fields.
