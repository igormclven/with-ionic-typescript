import Link from "next/link";
import type { ReactElement } from "react";

import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  href?: boolean;
  compact?: boolean;
  className?: string;
}

export function BrandMark({
  href = false,
  compact = false,
  className,
}: BrandMarkProps): ReactElement {
  const content = (
    <>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="26" height="26" role="presentation">
          <rect x="3" y="3" width="58" height="58" rx="17" fill="currentColor" opacity="0.12" />
          <path
            d="M17 40c3.5-13 13-21.5 27-22.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M29 45c4.5-8 11-12.5 19-13.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="5.5"
            strokeLinecap="round"
            opacity="0.55"
          />
          <circle cx="45" cy="18" r="6.5" fill="#FF9162" />
        </svg>
      </span>
      {!compact ? (
        <span className="brand-wordmark">
          <strong>{SITE.name}</strong>
          <span>Next.js + Ionic</span>
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href="/" className={cn("brand-link", className)}>
        {content}
      </Link>
    );
  }

  return <span className={cn("brand-link", className)}>{content}</span>;
}
