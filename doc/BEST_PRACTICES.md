# Fonts (Best Practice)

Keep it simple:
- One default font globally
- Extra fonts only where needed

## Default Font (Whole App)

Use `next/font` in `app/layout.tsx` and apply to `body`:

```tsx
const manrope = Manrope({ subsets: ["latin"] });
<body className={manrope.className}>{children}</body>
```

## Font For Specific Page/Component

Scope the font locally:

```tsx
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"] });
<h1 className={playfair.className}>Title</h1>
```

## Weights (light, bold, etc.)

Use Tailwind classes:
`font-light`, `font-normal`, `font-semibold`, `font-bold`

## Custom Local Font

Add `@font-face` in `app/globals.css`, then use a utility class only where needed (example: signature text).

## Rules

- Do not import many fonts in root layout.
- Keep decorative fonts scoped to components.
- Prefer variable fonts when possible.
