"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactElement, ReactNode } from "react";

import { SITE } from "@/content/site";

export function ThemeProvider({ children }: { children: ReactNode }): ReactElement {
  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme="light"
      enableSystem
      enableColorScheme
      storageKey={SITE.themeStorageKey}
      themes={["light", "dark"]}
    >
      {children}
    </NextThemesProvider>
  );
}
