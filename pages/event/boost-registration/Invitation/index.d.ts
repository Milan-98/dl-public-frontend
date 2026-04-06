import type { FormFieldConfig, FormLayoutConfig } from "@/components/shared/form/types";
import type { PageEnvelope, PageTheme } from "@/pages/shared/types";

type InvitationPageData = {
  theme: PageTheme;
  HeadText: string;
  hero: {
    avatarSrc: string;
    inviteeName: string;
    title: string;
    description: string;
  };
  socialProof: {
    title: string;
    avatarSrcs: string[];
    description: string;
  };
  eventDetail: {
    title: string;
    items: {
      icon: string;
      title: string;
      subtitle: string;
      link?: string;
    }[];
  };
  videoSection: {
    title: string;
    description: string;
  };
  bulletSections: {
    title: string;
    bulletPoints: {
      icon: string;
      title: string;
    }[];
  }[];
  additionalResources: {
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
  formSection: {
    title: string;
    submitButtonText: string;
    description: string;
    formId: string;
    layout: FormLayoutConfig;
    fields: FormFieldConfig[];
  };
};

export type GetBoostRegistrationInvitation = PageEnvelope<InvitationPageData>;
