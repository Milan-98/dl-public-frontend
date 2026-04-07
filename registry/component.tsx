import type { ComponentType } from "react";
import { Divider } from "@/components/boost-registration/Divider";
import { Header1 } from "@/components/header/Header1";
import { BulletSection1 } from "@/components/sections/BulletSection1";
import { EventDetails1 } from "@/components/sections/EventDetails1";
import { FormSection1 } from "@/components/sections/FormSection1";
import { ResourceSection1 } from "@/components/sections/ResourceSection1";
import { SocialProof1 } from "@/components/sections/SocialProof1";
import { VideoSection1 } from "@/components/sections/VideoSection1";
import type { BlockComponentMap } from "./types";

const BLOCK_COMPONENTS: BlockComponentMap = {
  hero1: Header1 as ComponentType<Record<string, unknown>>,
  socialProof1: SocialProof1 as ComponentType<Record<string, unknown>>,
  infoItem1: EventDetails1 as ComponentType<Record<string, unknown>>,
  videoSection1: VideoSection1 as ComponentType<Record<string, unknown>>,
  bulletPoints1: BulletSection1 as ComponentType<Record<string, unknown>>,
  additionalResources1: ResourceSection1 as ComponentType<Record<string, unknown>>,
  formSection1: FormSection1 as ComponentType<Record<string, unknown>>,
  divider1: Divider as ComponentType<Record<string, unknown>>,
};

export function resolveBlockComponent(type: string) {
  const Component = BLOCK_COMPONENTS[type];
  if (Component) return Component;
  if (process.env.NODE_ENV !== "production") {
    throw new Error(`[registry/component] Unknown block type "${type}"`);
  }
  return null;
}
