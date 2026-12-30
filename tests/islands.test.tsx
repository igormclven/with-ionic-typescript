import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/dynamic", () => ({
  default: (_loader: () => Promise<unknown>, options?: { loading?: () => React.ReactElement }) => {
    const DynamicStub = () => options?.loading?.() ?? null;
    DynamicStub.displayName = "DynamicStub";
    return DynamicStub;
  },
}));

describe("islas cliente", () => {
  it("exporta las cuatro islas y usa un estado de carga accesible", async () => {
    const { ComponentGalleryIsland, HomeDevicePreviewIsland, LabStudioIsland, RecipesViewIsland } =
      await import("@/components/islands");
    expect(typeof ComponentGalleryIsland).toBe("function");
    expect(typeof HomeDevicePreviewIsland).toBe("function");
    expect(typeof LabStudioIsland).toBe("function");
    expect(typeof RecipesViewIsland).toBe("function");
    render(<ComponentGalleryIsland />);
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByText(/Cargando galería de componentes/i)).toBeInTheDocument();
  });

  it("muestra el estado de carga de recetas y laboratorio", async () => {
    const { LabStudioIsland, RecipesViewIsland } = await import("@/components/islands");
    const { rerender } = render(<RecipesViewIsland />);
    expect(screen.getByText(/Cargando recetas interactivas/i)).toBeInTheDocument();
    rerender(<LabStudioIsland />);
    expect(screen.getByText(/Cargando laboratorio de tema/i)).toBeInTheDocument();
  });
});
