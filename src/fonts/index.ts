import localFont from "next/font/local";

export const fontSans = localFont({
  src: "./plus-jakarta-sans-latin.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  style: "normal",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const fontMono = localFont({
  src: "./jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  weight: "100 800",
  style: "normal",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
  adjustFontFallback: "Arial",
});

export const fontVariables = `${fontSans.variable} ${fontMono.variable}`;
