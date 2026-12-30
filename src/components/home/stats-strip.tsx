import type { ReactElement } from "react";

import { HOME_STATS } from "@/content/home";

export function StatsStrip(): ReactElement {
  return (
    <section aria-label="Cifras del laboratorio" className="section-tight">
      <div className="container-page">
        <div className="stats-strip overflow-hidden rounded-2xl border">
          {HOME_STATS.map((stat) => (
            <div key={stat.label} className="stat-item">
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
