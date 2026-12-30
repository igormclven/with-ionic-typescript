import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const setTheme = vi.fn();
const usePathname = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => usePathname(),
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme }),
}));

import { SiteHeader } from "@/components/layout/site-header";

describe("SiteHeader", () => {
  beforeEach(() => {
    setTheme.mockClear();
    usePathname.mockReturnValue("/componentes");
    HTMLDialogElement.prototype.showModal = vi.fn(function showModal(this: HTMLDialogElement) {
      this.setAttribute("open", "");
    });
    HTMLDialogElement.prototype.close = vi.fn(function close(this: HTMLDialogElement) {
      this.removeAttribute("open");
      this.dispatchEvent(new Event("close"));
    });
  });

  it("marca la ruta activa con aria-current", () => {
    render(<SiteHeader />);
    const active = screen.getByRole("link", { name: "Componentes" });
    expect(active).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Inicio" })).not.toHaveAttribute("aria-current");
  });

  it("abre y cierra el menú móvil con dialog", () => {
    render(<SiteHeader />);
    const openButton = screen.getByRole("button", { name: "Abrir menú de navegación" });
    expect(openButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(openButton);
    const dialog = document.getElementById("mobile-navigation") as HTMLDialogElement;
    expect(dialog).toHaveAttribute("open");
    expect(openButton).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Cerrar menú de navegación" }));
    expect(dialog).not.toHaveAttribute("open");
    expect(openButton).toHaveAttribute("aria-expanded", "false");
  });

  it("cierra el menú al hacer clic en el backdrop", () => {
    render(<SiteHeader />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menú de navegación" }));
    const dialog = document.getElementById("mobile-navigation") as HTMLDialogElement;
    fireEvent.click(dialog);
    expect(dialog).not.toHaveAttribute("open");
  });

  it("cambia entre tema claro y oscuro desde el botón", () => {
    render(<SiteHeader />);
    const toggle = screen.getByRole("button", { name: /Cambiar entre tema claro y oscuro/i });
    act(() => {
      fireEvent.click(toggle);
    });
    expect(setTheme).toHaveBeenCalledWith("dark");
  });
});
