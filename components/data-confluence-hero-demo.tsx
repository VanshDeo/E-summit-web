"use client";

import "@fontsource-variable/manrope";
import DataConfluenceHero, { type ConfluenceTag } from "@/components/ui/data-confluence-hero";

const PAST_SPONSOR_TAGS: ConfluenceTag[] = Array.from({ length: 14 }, (_, i) => ({
  id: `SP-${String(i + 1).padStart(2, "0")}`,
  label: `Sponsor ${i + 1}`,
}));

const settings = {
  tributaries: 14,
  flowSpeed: 1,
  groundPoints: 28,
  depthBlur: 11,
  glow: 1,
  cameraTravel: 950,
  showTags: true,
  accentColor: "#00D2BE",
};

export default function DataConfluenceHeroDemo(props: Partial<typeof settings> = {}) {
  const s = { ...settings, ...props };
  return (
    <main className="min-h-svh w-full bg-background" style={{ fontFamily: '"Manrope Variable", Manrope, system-ui, sans-serif' }}>
      <DataConfluenceHero
        className="dark min-h-svh"
        eyebrow="E-Summit · Partners"
        titleLines={["Past", "Sponsors"]}
        description=""
        primaryAction={null}
        secondaryAction={null}
        tags={PAST_SPONSOR_TAGS}
        tributaries={s.tributaries}
        flowSpeed={s.flowSpeed}
        groundPoints={s.groundPoints}
        depthBlur={s.depthBlur}
        glow={s.glow}
        cameraTravel={s.cameraTravel}
        showTags={s.showTags}
        accentColor={s.accentColor}
      />
    </main>
  );
}
