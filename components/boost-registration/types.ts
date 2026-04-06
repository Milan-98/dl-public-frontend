import type { FormFieldConfig, FormLayoutConfig } from "../shared/form/types";
import type { HeroComponentPropsMap } from "../shared/hero/registry/types";

export type SocialProof1Props = {
  title: string;
  avatarSrcs: string[];
  description: string;
};

export type EventDetail1Props = {
  title: string;
  items: {
    icon: string;
    title: string;
    subtitle: string;
    link?: string;
  }[];
};

export type VideoSection1Props = {
  title: string;
  description: string;
};

export type BulletPoints1Props = {
  title: string;
  bulletPoints: {
    icon: string;
    title: string;
  }[];
};

export type AdditionalResources1Props = {
  title: string;
  description: string;
  resource: {
    mainIcon: string;
    actionIcon: string;
    title: string;
    subtitle: string;
    buttonText: string;
  };
};

export type FormSection1Props = {
  title: string;
  submitButtonText: string;
  description: string;
  formId: string;
  layout: FormLayoutConfig;
  fields: FormFieldConfig[];
};

export type InvitationBlockPropsMap = {
  hero1: HeroComponentPropsMap["hero1"];
  socialProof1: SocialProof1Props;
  eventDetail1: EventDetail1Props;
  videoSection1: VideoSection1Props;
  bulletPoints1: BulletPoints1Props;
  additionalResources1: AdditionalResources1Props;
  formSection1: FormSection1Props;
};

export type InvitationBlockType = keyof InvitationBlockPropsMap;

export type InvitationBlock = {
  [K in InvitationBlockType]: {
    id: string;
    type: K;
    props: InvitationBlockPropsMap[K];
  };
}[InvitationBlockType];
