export type InfoItemCard1Props = {
  icon: string;
  title: string;
  subtitle: string;
  link?: string;
};

export type InfoItem1Props = {
  title: string;
  items: InfoItemCard1Props[];
};

export type InfoItemsSectionPropsMap = {
  infoItem1: InfoItem1Props;
};

export type InfoItemsSectionType = keyof InfoItemsSectionPropsMap;

export type InfoItemsSectionPayload = {
  [K in InfoItemsSectionType]: {
    type: K;
    props: InfoItemsSectionPropsMap[K];
  };
}[InfoItemsSectionType];
