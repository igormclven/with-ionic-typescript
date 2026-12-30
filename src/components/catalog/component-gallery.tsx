"use client";

import { useMemo, useState, type ReactElement } from "react";

import { ControlsDemos } from "@/components/catalog/controls-demos";
import { NavigationDemos } from "@/components/catalog/navigation-demos";
import { OverlayDemos } from "@/components/catalog/overlay-demos";
import { StructureDemos } from "@/components/catalog/structure-demos";
import {
  COMPONENT_GROUPS,
  TOTAL_COMPONENT_DEMOS,
  type ComponentGroupId,
} from "@/content/components";
import { cn } from "@/lib/utils";

type Filter = ComponentGroupId | "todos";

const GROUP_DEMOS: Record<ComponentGroupId, () => ReactElement> = {
  controles: ControlsDemos,
  estructura: StructureDemos,
  superposiciones: OverlayDemos,
  navegacion: NavigationDemos,
};

export function ComponentGallery(): ReactElement {
  const [filter, setFilter] = useState<Filter>("todos");

  const visibleGroups = useMemo(
    () =>
      filter === "todos"
        ? COMPONENT_GROUPS
        : COMPONENT_GROUPS.filter((group) => group.id === filter),
    [filter],
  );

  const visibleCount = visibleGroups.reduce((total, group) => total + group.items.length, 0);

  return (
    <section className="section-tight" aria-label="Galería de componentes Ionic">
      <div className="container-page">
        <div className="filter-bar">
          <div className="filter-tabs" role="group" aria-label="Filtrar componentes por grupo">
            <button
              type="button"
              className="filter-tab"
              aria-pressed={filter === "todos"}
              onClick={() => setFilter("todos")}
            >
              Todos
              <span className="filter-count">{TOTAL_COMPONENT_DEMOS}</span>
            </button>
            {COMPONENT_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                className="filter-tab"
                aria-pressed={filter === group.id}
                onClick={() => setFilter(group.id)}
              >
                {group.label}
                <span className="filter-count">{group.items.length}</span>
              </button>
            ))}
          </div>
          <p className="filter-result" aria-live="polite">
            {visibleGroups.length} de {COMPONENT_GROUPS.length} grupos · {visibleCount} de{" "}
            {TOTAL_COMPONENT_DEMOS} componentes
          </p>
        </div>

        {visibleGroups.map((group) => {
          const Demos = GROUP_DEMOS[group.id];
          return (
            <section
              key={group.id}
              id={group.id}
              className="component-group"
              aria-labelledby={`grupo-${group.id}`}
              data-group={group.id}
            >
              <header className="component-group-head">
                <div>
                  <p className="eyebrow">{group.eyebrow}</p>
                  <h2 id={`grupo-${group.id}`} className="section-title mt-3">
                    {group.title}
                  </h2>
                  <p>{group.description}</p>
                </div>
                <span className="tag tag-primary">{group.items.length} demos</span>
              </header>

              <div className={cn("demo-grid")}>
                <Demos />
              </div>

              <ul className="component-tag-list mt-4" aria-label={`Componentes de ${group.label}`}>
                {group.items.map((item) => (
                  <li key={item.name} className="tag" title={item.detail}>
                    {item.name}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
