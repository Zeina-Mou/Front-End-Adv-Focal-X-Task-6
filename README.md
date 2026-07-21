# Blog Platform

A small blog/newsletter front-end built with **React 19**, **TypeScript**,
**Redux Toolkit**, **React Router**, and **Tailwind CSS v4**, bundled with **Vite**.

This is a reorganized version of the original project: same libraries,
same behavior and visual output, but with a clearer feature-based folder
structure, descriptive file/component names, renamed image assets, and
English documentation throughout the code.

## Tech stack

- React 19 + TypeScript
- Redux Toolkit / React-Redux (state management)
- React Router v7 (routing)
- Tailwind CSS v4 (styling)
- react-icons (icon set)
- Vite (dev server & bundler)

## Project structure

```
src/
├── main.tsx                     # App entry point & router setup
├── index.css                    # Tailwind entry point
├── app/
│   └── store.ts                 # Redux store configuration
├── features/                    # Redux slices, grouped by domain
│   ├── theme/themeSlice.ts      # Color theme + mobile menu state
│   ├── posts/postsSlice.ts      # Post dataset, selection & selectors
│   └── pagination/paginationSlice.ts
├── types/
│   └── index.ts                 # Shared TypeScript interfaces
├── data/
│   └── posts.json               # Static post dataset
├── assets/images/                # Cover & section illustrations
├── components/
│   ├── layout/                  # Header, footer, nav link, layout shell
│   ├── posts/                   # Post card, post list, post detail
│   └── common/                  # Hero banner, newsletter form
└── pages/
    ├── LandingPage.tsx           # "/"
    ├── PostDetailsPage.tsx       # "/blog/:id"
    └── NewsletterPage.tsx        # "/newsletter"
```

## Getting started

```bash
npm install
npm run dev       # start the local dev server
npm run build      # type-check and build for production
npm run preview    # preview the production build locally
npm run lint       # run ESLint
```
