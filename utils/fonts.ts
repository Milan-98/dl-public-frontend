import localFont from "next/font/local";

export const fontRecoleta = localFont({
  src: "../public/fonts/Recoleta.otf",
  display: "swap",
  preload: true,
  fallback: ["serif"],
  adjustFontFallback: "Times New Roman",
});

export const fontBrittanySignature = localFont({
  src: "../public/fonts/BrittanySignature.ttf",
  display: "swap",
  preload: true,
  fallback: ["cursive"],
  adjustFontFallback: false,
});
