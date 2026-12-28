export interface JourneySection {
  top: number;
  height: number;
}

export interface JourneySections {
  hero: JourneySection;
  evolution: JourneySection;
  molecular: JourneySection;
  solar: JourneySection;
  galactic: JourneySection;
  belief: JourneySection;
}

const progress = (scroll: number, start: number, end: number) =>
  Math.min(1, Math.max(0, (scroll - start) / Math.max(1, end - start)));
const ease = (value: number) => value * value * (3 - 2 * value);

/** Derive every transition from position, including jumps and reverse scrolling. */
export function getJourneyState(scroll: number, viewport: number, sections: JourneySections) {
  const { hero, evolution, molecular, solar, galactic, belief } = sections;
  const entry = (section: JourneySection) =>
    progress(scroll, section.top - viewport, section.top - viewport / 2);
  const quantumExit = progress(
    scroll,
    evolution.top - viewport / 2,
    evolution.top + evolution.height - viewport / 2,
  );
  const atomicEntry = Math.min(quantumExit * 2, 1);
  const molecularEntry = entry(molecular);
  const solarEntry = entry(solar);
  const galacticEntry = entry(galactic);
  const treeMorph = entry(belief);

  let cameraZ = 5 + progress(scroll, hero.top, hero.top + hero.height) * 5;
  if (scroll >= evolution.top - viewport / 2) cameraZ = 10;
  if (scroll >= molecular.top - viewport / 2) cameraZ = 12;
  if (scroll >= solar.top - viewport / 2) cameraZ = 20;
  if (galacticEntry > 0) cameraZ = 20 + ease(Math.max((galacticEntry - 0.6) / 0.4, 0)) * 20;
  if (galacticEntry === 1) {
    cameraZ = 40 + ease(progress(scroll, galactic.top - viewport / 2, galactic.top + galactic.height - viewport / 2)) * 30;
  }
  if (treeMorph > 0) cameraZ = 70 - ease(treeMorph) * 20;

  return { quantumExit, atomicEntry, molecularEntry, solarEntry, galacticEntry, treeMorph, cameraZ };
}
