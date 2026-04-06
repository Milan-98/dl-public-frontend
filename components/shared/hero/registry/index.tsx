import { Hero1 } from "../Hero1";
import type { HeroComponentPropsMap, HeroInput, HeroPayload, HeroType } from "./types";

type HeroComponentMap = {
  [K in HeroType]: React.ComponentType<HeroComponentPropsMap[K]>;
};

export const HERO_COMPONENTS: HeroComponentMap = {
  hero1: Hero1,
};

function normalizeHeroPayload(hero: HeroInput): HeroPayload {
  if ("type" in hero) {
    return hero;
  }

  return {
    type: "hero1",
    ...hero,
  };
}

export function HeroRenderer({ hero }: { hero: HeroInput }) {
  const normalizedHero = normalizeHeroPayload(hero);
  const { type, ...heroProps } = normalizedHero;
  const Component = HERO_COMPONENTS[type];

  return <Component {...heroProps} />;
}

export type { HeroInput, HeroPayload, HeroType } from "./types";
