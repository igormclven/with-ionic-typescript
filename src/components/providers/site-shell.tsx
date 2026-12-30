"use client";

import { useSyncExternalStore, type ReactElement, type ReactNode } from "react";

import { IonApp } from "@/components/ionic";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const subscribe = (): (() => void) => () => undefined;
const getSnapshot = (): boolean => true;
const getServerSnapshot = (): boolean => false;

export function SiteShell({ children }: { children: ReactNode }): ReactElement {
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const content = (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  );

  if (!mounted) return content;
  return <IonApp>{content}</IonApp>;
}
