import type { ComponentType } from "react";
import { AdditionalResources } from "./AdditionalResources";
import { BulletPoints } from "./BulletPoints";
import { EventDetail } from "./EventDetail";
import { FormSection } from "./FormSection";
import { SocialProof } from "./SocialProof";
import { VideoSection } from "./VideoSection";
import type { InvitationBlock, InvitationBlockPropsMap, InvitationBlockType } from "./types";
import { HeroRenderer } from "../shared/hero/registry";

function Hero1Block(props: InvitationBlockPropsMap["hero1"]) {
  return <HeroRenderer hero={{ type: "hero1", ...props }} />;
}

type BlockComponentMap = {
  [K in InvitationBlockType]: ComponentType<InvitationBlockPropsMap[K]>;
};

const BLOCK_COMPONENTS: BlockComponentMap = {
  hero1: Hero1Block,
  socialProof1: SocialProof,
  eventDetail1: EventDetail,
  videoSection1: VideoSection,
  bulletPoints1: BulletPoints,
  additionalResources1: AdditionalResources,
  formSection1: FormSection,
};

export function InvitationBlockRenderer({ block }: { block: InvitationBlock }) {
  const Component = BLOCK_COMPONENTS[block.type] as ComponentType<typeof block.props>;
  return <Component {...block.props} />;
}
