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

export type HexColor = `#${string}`;

export type PageTheme = {
  primary: HexColor;
  secondary: HexColor;
};

export type PageEnvelope<TData> = {
  meta: PageMeta;
  data: TData;
};
