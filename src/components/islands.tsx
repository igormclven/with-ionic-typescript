"use client";

import dynamic from "next/dynamic";
import type { ReactElement } from "react";

function LoadingBox({
  label,
  minHeight = "16rem",
}: {
  label: string;
  minHeight?: string;
}): ReactElement {
  return (
    <div
      className="grid place-items-center rounded-2xl border border-dashed border-[var(--line-strong)] bg-[var(--surface)] p-6 text-center"
      style={{ minHeight }}
      role="status"
    >
      <p className="mini-eyebrow">{label}</p>
    </div>
  );
}

export const HomeDevicePreviewIsland = dynamic(
  () => import("@/components/home/home-device-preview").then((mod) => mod.HomeDevicePreview),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-full place-items-center p-6">
        <p className="mini-eyebrow">Cargando demo…</p>
      </div>
    ),
  },
);

export const ComponentGalleryIsland = dynamic(
  () => import("@/components/catalog/component-gallery").then((mod) => mod.ComponentGallery),
  {
    ssr: false,
    loading: () => (
      <div className="container-page section-tight">
        <LoadingBox label="Cargando galería de componentes…" minHeight="24rem" />
      </div>
    ),
  },
);

export const RecipesViewIsland = dynamic(
  () => import("@/components/recipes/recipes-view").then((mod) => mod.RecipesView),
  {
    ssr: false,
    loading: () => (
      <div className="container-page section-tight">
        <LoadingBox label="Cargando recetas interactivas…" minHeight="28rem" />
      </div>
    ),
  },
);

export const LabStudioIsland = dynamic(
  () => import("@/components/lab/lab-studio").then((mod) => mod.LabStudio),
  {
    ssr: false,
    loading: () => (
      <div className="container-page section-tight">
        <LoadingBox label="Cargando laboratorio de tema…" minHeight="28rem" />
      </div>
    ),
  },
);
