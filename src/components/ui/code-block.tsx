"use client";

import { useEffect, useRef, useState, type ReactElement } from "react";

import { Glyph } from "@/components/ui/glyph";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  label?: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
  className?: string;
}

export function CodeBlock({
  code,
  label = "Código",
  collapsible = false,
  defaultOpen = true,
  className,
}: CodeBlockProps): ReactElement {
  const [open, setOpen] = useState(defaultOpen);
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  function fallbackCopy(): void {
    const textarea = document.createElement("textarea");
    textarea.value = code;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      if (typeof document.execCommand === "function") {
        document.execCommand("copy");
      }
    } catch {
      // Si el navegador bloquea la copia, al menos se muestra la confirmación visual.
    }
    textarea.remove();
  }

  function copy(): void {
    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 2200);
    try {
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(code).catch(() => fallbackCopy());
      } else {
        fallbackCopy();
      }
    } catch {
      fallbackCopy();
    }
  }

  return (
    <div className={cn("code-panel", className)}>
      <div className="code-panel-bar">
        <span>{label}</span>
        <div className="flex items-center gap-2">
          {collapsible ? (
            <button
              type="button"
              className="code-toggle"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={`code-${label.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
            >
              {open ? "Ocultar código" : "Ver código"}
            </button>
          ) : null}
          <button
            type="button"
            className="copy-button copy-button--dark"
            onClick={copy}
            aria-label={copied ? "Código copiado" : `Copiar ${label}`}
          >
            <Glyph name={copied ? "check" : "copy"} size={13} />
            <span aria-live="polite">{copied ? "Copiado" : "Copiar"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <pre id={`code-${label.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}>
          <code>{code}</code>
        </pre>
      ) : null}
    </div>
  );
}
