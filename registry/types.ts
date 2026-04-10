import type { ComponentType, ReactNode } from "react";

export type SurfaceTheme = {
  primary: string;
  secondary: string;
  bodyBlock: string;
  titleText?: string;
};

export type SurfaceBlock = {
  id: string;
  type: string;
  enabled?: boolean;
  order?: number;
  props?: Record<string, unknown>;
};

export type SurfaceScreen = {
  id: string;
  enabled?: boolean;
  order?: number;
  theme: SurfaceTheme;
  blocks: SurfaceBlock[];
};

export type SurfaceData = {
  settings?: {
    textHighlightInPreview?: boolean;
  };
  data: {
    activeScreenId?: string;
    screens: SurfaceScreen[];
  };
};

export type BodyComponentProps = {
  primary: string;
  secondary: string;
  background?: string;
  titleText?: string;
  children: ReactNode;
};

export type BodyRenderInput = {
  bodyBlock: string;
  primary: string;
  secondary: string;
  titleText?: string;
  children: ReactNode;
};

export type BlockComponentMap = Record<string, ComponentType<Record<string, unknown>>>;
