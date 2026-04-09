import type { ComponentType } from "react";
import { Body1 } from "@/components/body/body1";
import { Body2 } from "@/components/body/body2";
import type { BodyComponentProps, BodyRenderInput } from "./types";

const BODY_COMPONENTS: Record<string, ComponentType<BodyComponentProps>> = {
  body1: Body1,
  body2: Body2,
};

export function renderWithinBody({
  bodyBlock,
  primary,
  secondary,
  titleText,
  children,
}: BodyRenderInput) {
  const BodyComponent = BODY_COMPONENTS[bodyBlock];

  if (!BodyComponent) {
    if (process.env.NODE_ENV !== "production") {
      throw new Error(`[registry/body] Unknown bodyBlock "${bodyBlock}"`);
    }
    return (
      <Body1 primary={primary} secondary={secondary} background={primary} titleText={titleText}>
        {children}
      </Body1>
    );
  }

  return (
    <BodyComponent primary={primary} secondary={secondary} background={primary} titleText={titleText}>
      {children}
    </BodyComponent>
  );
}
