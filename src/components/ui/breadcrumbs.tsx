import Link from "next/link";
import type { ReactElement } from "react";

import { Glyph } from "@/components/ui/glyph";
import { toRoute } from "@/lib/routes";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: readonly Crumb[] }): ReactElement {
  return (
    <nav aria-label="Migas de pan" className="breadcrumbs">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <span key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
            {index > 0 ? <Glyph name="chevronForward" size={11} /> : null}
            {item.href && !last ? (
              <Link href={toRoute(item.href)}>{item.label}</Link>
            ) : (
              <span aria-current={last ? "page" : undefined}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
