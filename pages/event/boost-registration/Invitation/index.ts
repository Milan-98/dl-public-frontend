import type { InvitationBlock } from "@/components/boost-registration/types";
import type { PageEnvelope, PageTheme } from "@/pages/shared/types";

type InvitationPageData = {
  theme: PageTheme;
  headText: string;
  blocks: InvitationBlock[];
};

export type GetBoostRegistrationInvitation = PageEnvelope<InvitationPageData>;
