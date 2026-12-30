"use client";

import { useTheme } from "next-themes";
import type { ReactElement } from "react";

import { Glyph } from "@/components/ui/glyph";

export function ThemeToggle(): ReactElement {
  const { resolvedTheme, setTheme } = useTheme();

  function toggle(): void {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="icon-button theme-toggle"
      aria-label="Cambiar entre tema claro y oscuro"
      title="Cambiar tema"
    >
      <Glyph name="sunny" size={18} className="dark:hidden" />
      <Glyph name="moon" size={18} className="hidden dark:block" />
    </button>
  );
}
