export type PageMeta = {
  id: string;
  version: number;
  title: string;
  description: string;
  createdBy: string;
  createdAt: string;
  campaignId?: string;
  recipientId?: string;
  invitationId?: string;
};

export type ColorToken = string;

export type PageTheme = {
  primary: ColorToken;
  secondary: ColorToken;
};

export type PageEnvelope<TData> = {
  meta: PageMeta;
  data: TData;
};
