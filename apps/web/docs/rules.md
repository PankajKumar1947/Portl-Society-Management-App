# Web Frontend Rules

## Visual Design

- No excess eyebrows.
- Avoid excess uppercase, italics, and custom leading/tracking — they look AI-generated.
- Never hardcode colours in components; use semantic tokens (primary, secondary, etc.). Keep marketing and shared navigation copy in `content/`; module-specific CRUD labels and placeholders can live inline in components.
- Never hardcode text sizes. Use the type scale (`sm`, `base`, `lg`, …); never smaller than `sm`.
- Use canonical Tailwind classes. Never use arbitrary values when a canonical utility exists (e.g. `aspect-4/5` not `aspect-[4/5]`, `bg-linear-to-t` not `bg-gradient-to-t`, `border-8` not `border-[32px]`, `max-w-105` not `max-w-[420px]`). Avoids editor `tailwindcss/suggestCanonicalClasses` warnings.

## Component Architecture

- Identify reusable components first and create them before building pages.
- Before creating a new component, check whether one already exists.
- Compose pages from components.
- Default to Server Components; use Client Components only where interaction requires it. Use Server Components wherever they can be used.
- Follow shadcn: install components with the shadcn CLI when available, build custom components as wrappers over them, and keep the shadcn style/theme.

## Folder Structure

- Shared components live in `components/`.
- shadcn components live in `components/ui/`.
- Module-specific components live in `app/<module>/_components/`.
