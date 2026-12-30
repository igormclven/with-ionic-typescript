import { render, screen } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ionic", () => {
  const make = (tag: string) => {
    const Component = ({
      children,
      ...props
    }: Record<string, unknown> & { children?: ReactNode }) => createElement(tag, props, children);
    Component.displayName = tag;
    return Component;
  };
  return {
    IonPage: make("div"),
    IonHeader: make("div"),
    IonToolbar: make("div"),
    IonTitle: make("div"),
    IonContent: make("div"),
    IonButton: make("button"),
    IonInput: make("div"),
    IonList: make("ul"),
    IonItem: make("li"),
    IonLabel: make("span"),
    IonItemSliding: make("div"),
    IonItemOptions: make("div"),
    IonItemOption: make("button"),
    IonCheckbox: make("div"),
    IonProgressBar: make("div"),
    IonToast: make("div"),
    IonSearchbar: make("div"),
    IonSegment: make("div"),
    IonSegmentButton: make("button"),
    IonCard: make("article"),
    IonCardHeader: make("div"),
    IonCardSubtitle: make("span"),
    IonCardTitle: make("h3"),
    IonCardContent: make("div"),
    IonIcon: make("span"),
    IonModal: make("div"),
    IonAlert: make("div"),
    IonToggle: make("div"),
    IonRadioGroup: make("div"),
    IonRadio: make("div"),
    IonRange: make("div"),
    IonSelect: make("div"),
    IonSelectOption: make("span"),
    IonNote: make("span"),
    IonChip: make("span"),
    IonAvatar: make("span"),
    IonThumbnail: make("span"),
    IonBadge: make("span"),
    IonAccordionGroup: make("div"),
    IonAccordion: make("div"),
    IonGrid: make("div"),
    IonRow: make("div"),
    IonCol: make("div"),
    IonSkeletonText: make("div"),
    IonBreadcrumbs: make("nav"),
    IonBreadcrumb: make("span"),
    IonTabBar: make("div"),
    IonTabButton: make("button"),
    useIonToast: () => [vi.fn(), vi.fn()],
    useIonAlert: () => [vi.fn(), vi.fn()],
    useIonActionSheet: () => [vi.fn(), vi.fn()],
    useIonLoading: () => [vi.fn(), vi.fn()],
    useIonPopover: () => [vi.fn(), vi.fn()],
  };
});

import { RecipesView } from "@/components/recipes/recipes-view";

describe("RecipesView", () => {
  it("muestra las tres recetas como pestañas", () => {
    render(<RecipesView />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);
    expect(tabs.map((tab) => tab.textContent?.replace(/\s+/g, " ").trim())).toEqual([
      "01 Equipaje",
      "02 Explorar",
      "03 Ajustes",
    ]);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  });

  it("cambia de receta y actualiza el panel y su título", async () => {
    const { default: userEvent } = await import("@testing-library/user-event");
    const user = userEvent.setup();
    render(<RecipesView />);
    expect(
      screen.getByRole("heading", { name: /Lista de equipaje con swipe/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: /02 Explorar/i }));
    expect(screen.getByRole("tab", { name: /02 Explorar/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("heading", { name: /Explorador con buscador/i })).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: /03 Ajustes/i }));
    expect(screen.getByRole("heading", { name: /Panel de ajustes/i })).toBeInTheDocument();
  });

  it("expone el código TSX plegado por defecto", () => {
    render(<RecipesView />);
    expect(screen.getByRole("button", { name: "Ver código" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.getByText("PackingList.tsx")).toBeInTheDocument();
  });
});
