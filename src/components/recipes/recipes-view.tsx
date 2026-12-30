"use client";

import { useState, type ReactElement } from "react";

import { DeviceFrame } from "@/components/device/device-frame";
import { ExploreDemo } from "@/components/recipes/explore-demo";
import { PackingList } from "@/components/recipes/packing-list";
import { SettingsDemo } from "@/components/recipes/settings-demo";
import { CodeBlock } from "@/components/ui/code-block";
import { RECIPES, type RecipeId } from "@/content/recipes";

function RecipeDemo({ id }: { id: RecipeId }): ReactElement {
  if (id === "equipaje") return <PackingList />;
  if (id === "explorar") return <ExploreDemo />;
  return <SettingsDemo />;
}

export function RecipesView(): ReactElement {
  const [activeId, setActiveId] = useState<RecipeId>("equipaje");
  const active = RECIPES.find((recipe) => recipe.id === activeId) ?? RECIPES[0];

  return (
    <section className="section-tight" aria-label="Recetas interactivas">
      <div className="container-page">
        <div className="recipe-tabs" role="tablist" aria-label="Elegir receta">
          {RECIPES.map((recipe, index) => {
            const selected = recipe.id === activeId;
            return (
              <button
                key={recipe.id}
                type="button"
                role="tab"
                id={`recipe-tab-${recipe.id}`}
                aria-selected={selected}
                aria-controls="recipe-panel"
                tabIndex={selected ? 0 : -1}
                className="recipe-tab"
                onClick={() => setActiveId(recipe.id)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                  event.preventDefault();
                  const direction = event.key === "ArrowRight" ? 1 : -1;
                  const nextIndex = (index + direction + RECIPES.length) % RECIPES.length;
                  const next = RECIPES[nextIndex];
                  if (!next) return;
                  setActiveId(next.id);
                  document.getElementById(`recipe-tab-${next.id}`)?.focus();
                }}
              >
                <span className="recipe-tab-index">0{index + 1}</span> {recipe.label}
              </button>
            );
          })}
        </div>

        {active ? (
          <div
            id="recipe-panel"
            role="tabpanel"
            aria-labelledby={`recipe-tab-${active.id}`}
            className="recipe-layout"
          >
            <div className="recipe-copy">
              <p className="eyebrow">{active.eyebrow}</p>
              <h2>{active.title}</h2>
              <p>{active.description}</p>
              <ul className="recipe-bullets">
                {active.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="mt-6">
                <CodeBlock
                  code={active.code}
                  label={active.codeLabel}
                  collapsible
                  defaultOpen={false}
                />
              </div>
            </div>

            <div className="recipe-frame-wrap">
              <DeviceFrame tall>
                <RecipeDemo id={active.id} />
              </DeviceFrame>
              <p className="max-w-sm text-center text-xs leading-relaxed text-[var(--text-muted)]">
                Marco de dispositivo con IonPage e IonContent aislados: el scroll interno no afecta
                al resto de la página.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
