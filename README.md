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
```

## Structure

```text
src/
├── components/   # page sections (Header, About, Experience, ...)
├── layouts/      # base HTML layout
├── pages/        # routes
└── styles/       # global CSS (Tailwind)
```
