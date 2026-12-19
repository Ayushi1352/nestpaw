# Nestpaw Veterinary & Pet Sanctuary

Multi-page Next.js App Router website for a veterinary clinic, grooming spa, boarding and pet adoption.

## Structure

- `app/`: one folder per page, plus `layout.tsx`, `globals.css`, `not-found.tsx` and `icon.svg`. Pages only pick a section's variant from the JSON and pass it on.
- `components/common/`: `Header`, `Footer` and `Breadcrumb`.
- `components/sections/`: the page sections, each with its own `type Props`.
- `components/ui/`: shared helpers (cards, icons, form fields, filter, pagination, class names).
- `data/templates.json`: all text, links and image paths. `sections.<Name>.variants.<Variant>` holds a section's content, `templateComponents` lists what each page shows.
- `types/templates.types.ts`: the types of that JSON.

## Commands

```bash
npm run dev
npm run build
npm run lint
```
