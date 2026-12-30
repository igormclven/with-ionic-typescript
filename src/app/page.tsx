import type { ReactElement } from "react";

import { ExploreGrid } from "@/components/home/explore-grid";
import { HomeCta } from "@/components/home/home-cta";
import { HomeHero } from "@/components/home/home-hero";
import { HomeHighlights } from "@/components/home/home-highlights";
import { StatsStrip } from "@/components/home/stats-strip";

export default function HomePage(): ReactElement {
  return (
    <>
      <HomeHero />
      <StatsStrip />
      <ExploreGrid />
      <HomeHighlights />
      <HomeCta />
    </>
  );
}
