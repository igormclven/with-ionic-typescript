"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactElement } from "react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { BrandMark } from "@/components/ui/brand-mark";
import { Glyph } from "@/components/ui/glyph";
import { NAV_LINKS } from "@/content/site";
import { cn } from "@/lib/utils";

function isActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader(): ReactElement {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback((): void => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setMenuOpen(false);
    document.body.classList.remove("overflow-hidden");
  }, []);

  const openMenu = useCallback((): void => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setMenuOpen(true);
    document.body.classList.add("overflow-hidden");
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = (): void => {
      setMenuOpen(false);
      document.body.classList.remove("overflow-hidden");
    };

    const handleBackdropClick = (event: MouseEvent): void => {
      if (event.target === dialog) closeMenu();
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handleBackdropClick);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleBackdropClick);
      document.body.classList.remove("overflow-hidden");
    };
  }, [closeMenu]);

  return (
    <header className="site-header">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-3">
        <BrandMark href />

        <nav aria-label="Navegación principal" className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="nav-link"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={openMenu}
            aria-label="Abrir menú de navegación"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="icon-button lg:hidden"
          >
            <Glyph name="menu" size={20} />
          </button>
        </div>
      </div>

      <dialog
        id="mobile-navigation"
        ref={dialogRef}
        aria-label="Menú de navegación móvil"
        className="mobile-drawer lg:hidden"
      >
        <div className="flex h-full flex-col overflow-y-auto p-5">
          <div className="flex items-center justify-between gap-4">
            <BrandMark />
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Cerrar menú de navegación"
              className="icon-button"
            >
              <Glyph name="close" size={20} />
            </button>
          </div>

          <nav aria-label="Navegación móvil" className="mt-7">
            <ul className="grid gap-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href, pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={cn("drawer-link")}
                    >
                      <strong>{item.label}</strong>
                      <span>{item.description}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <p className="mt-auto pt-6 font-mono text-[0.64rem] leading-relaxed text-[var(--text-muted)]">
            Ejemplo comunitario · Next.js 16.5 + Ionic 9.1
          </p>
        </div>
      </dialog>
    </header>
  );
}
