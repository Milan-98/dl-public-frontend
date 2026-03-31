# Fonts (Best Practice)

Keep it simple:
- One default font globally
- Extra fonts only where needed

## Fonts We Use

- `Inter` -> default font for the full app (set in `app/layout.tsx`)
- `Recoleta` -> brand/display font (used in boost registration and similar sections)
- `Brittany Signature` -> signature/decorative font (use only where needed)

## Global Default Font (Inter)

Use `next/font/google` in `app/layout.tsx` and apply to `body`:

```tsx
const inter = Inter({ subsets: ["latin"] });
<body className={inter.className}>{children}</body>
```

## Local Fonts (Recoleta, Brittany Signature)

We load local fonts with `next/font/local` in one shared file:
- `utils/fonts.ts`

```tsx
import localFont from "next/font/local";

export const recoleta = localFont({
  src: "../public/fonts/Recoleta.otf",
  display: "swap",
});

export const brittanySignature = localFont({
  src: "../public/fonts/BrittanySignature.ttf",
  display: "swap",
});
```

Then import anywhere:

```tsx
import { recoleta, brittanySignature } from "@/utils/fonts";

<h1 className={recoleta.className}>Heading</h1>
<p className={brittanySignature.className}>Signature</p>
```

## Where To Use What

- `Inter`: body text, forms, UI labels, paragraphs
- `Recoleta`: hero headings, section titles, marketing headlines
- `Brittany Signature`: signature text only (small decorative usage)

## Font Weight Usage

Use Tailwind classes:
`font-light`, `font-normal`, `font-semibold`, `font-bold`

## Rules

- Keep `Inter` as the only global default.
- Import local fonts from `@/utils/fonts` (single source of truth).
- Do not redefine the same font in multiple files.
- Keep decorative fonts (`Brittany Signature`) scoped and limited.
- Prefer `.woff2` files for production when available.
