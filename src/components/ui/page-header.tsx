import type { ReactElement, ReactNode } from "react";

import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  crumbs: readonly Crumb[];
  meta?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  meta,
}: PageHeaderProps): ReactElement {
  return (
    <section className="page-hero">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-page page-hero-inner">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title mt-4 max-w-4xl">{title}</h1>
        <div className="lead-text mt-5 max-w-2xl">{description}</div>
        {meta ? <div className="mt-6 flex flex-wrap items-center gap-2">{meta}</div> : null}
      </div>
    </section>
  );
}
