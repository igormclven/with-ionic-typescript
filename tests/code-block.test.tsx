import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { CodeBlock } from "@/components/ui/code-block";

describe("CodeBlock", () => {
  it("muestra el código y un botón para copiarlo", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    render(<CodeBlock code="const x = 1;" label="demo.ts" />);
    expect(screen.getByText("const x = 1;")).toBeInTheDocument();
    const button = screen.getByRole("button", { name: /Copiar demo\.ts/i });
    await user.click(button);
    expect(writeText).toHaveBeenCalledWith("const x = 1;");
    expect(screen.getByText("Copiado")).toBeInTheDocument();
  });

  it("permite plegar y desplegar el código cuando es colapsable", async () => {
    const user = userEvent.setup();
    render(
      <CodeBlock code="console.log(1);" label="plegable.ts" collapsible defaultOpen={false} />,
    );
    expect(screen.queryByText("console.log(1);")).not.toBeInTheDocument();
    const toggle = screen.getByRole("button", { name: "Ver código" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(screen.getByText("console.log(1);")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ocultar código" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("usa el fallback de copia si la Clipboard API rechaza", async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockRejectedValue(new Error("sin permiso")) },
      configurable: true,
    });
    const execCommand = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, "execCommand", { value: execCommand, configurable: true });
    render(<CodeBlock code="fallback" label="fallback.ts" />);
    await user.click(screen.getByRole("button", { name: /Copiar fallback\.ts/i }));
    expect(execCommand).toHaveBeenCalledWith("copy");
    expect(screen.getByText("Copiado")).toBeInTheDocument();
  });
});
