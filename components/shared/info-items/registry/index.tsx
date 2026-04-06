import type { ComponentType } from "react";
import { InfoItem1 } from "../InfoItem1";
import type { InfoItemsSectionPayload, InfoItemsSectionPropsMap, InfoItemsSectionType } from "./types";

type InfoItemsSectionComponentMap = {
  [K in InfoItemsSectionType]: ComponentType<InfoItemsSectionPropsMap[K]>;
};

const INFO_ITEMS_SECTION_COMPONENTS: InfoItemsSectionComponentMap = {
  infoItem1: InfoItem1,
};

export function InfoItemsSectionRenderer({ section }: { section: InfoItemsSectionPayload }) {
  const Component = INFO_ITEMS_SECTION_COMPONENTS[section.type];
  return <Component {...section.props} />;
}

export type {
  InfoItemsSectionPayload,
  InfoItemsSectionPropsMap,
  InfoItemsSectionType,
} from "./types";
