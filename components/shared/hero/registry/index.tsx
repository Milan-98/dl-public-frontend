import { Hero1 } from "../Hero1";
import type { HeroComponentPropsMap, HeroPayload, HeroType } from "./types";

type HeroComponentMap = {
  [K in HeroType]: React.ComponentType<HeroComponentPropsMap[K]>;
};

export const HERO_COMPONENTS: HeroComponentMap = {
  hero1: Hero1,
};

export function HeroRenderer({ hero }: { hero: HeroPayload }) {
  const { type, ...heroProps } = hero;
  const Component = HERO_COMPONENTS[type];

  return <Component {...heroProps} />;
}

export type { HeroPayload, HeroType } from "./types";
