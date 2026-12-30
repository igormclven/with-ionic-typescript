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
      <span className="theme-toggle-icon theme-toggle-icon--sun">
        <Glyph name="sunny" size={18} />
      </span>
      <span className="theme-toggle-icon theme-toggle-icon--moon">
        <Glyph name="moon" size={18} />
      </span>
    </button>
  );
}
