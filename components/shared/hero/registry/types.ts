export type Hero1Props = {
  avatarSrc: string;
  inviteeName: string;
  title: string;
  description: string;
};

export type HeroComponentPropsMap = {
  hero1: Hero1Props;
};

export type HeroType = keyof HeroComponentPropsMap;

export type HeroPayload = {
  [K in HeroType]: { type: K } & HeroComponentPropsMap[K];
}[HeroType];
