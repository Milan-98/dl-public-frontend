import type { ComponentType } from "react";
import { Header1 } from "@/components/header/Header1";
import { BulletSection1 } from "@/components/sections/BulletSection1";
import { EventDetails1 } from "@/components/sections/EventDetails1";
import { FormSection1 } from "@/components/sections/FormSection1";
import { ResourceSection1 } from "@/components/sections/ResourceSection1";
import { SocialProof1 } from "@/components/sections/SocialProof1";
import { VideoSection1 } from "@/components/sections/VideoSection1";
import type { BlockComponentMap } from "./types";
import { Divider1 } from "@/components/sections/Divider1";
import { Footer1 } from "@/components/footer/Footer1";
import { Header2 } from "@/components/header/Header2";
import { AddEventToCalendar1 } from "@/components/sections/AddEventToCalendar1";
import { Footer2 } from "@/components/footer/Footer2";
import { InvitationSection1 } from "@/components/sections/InvitationSection1";

const BLOCK_COMPONENTS: BlockComponentMap = {
  header1: Header1 as ComponentType<Record<string, unknown>>,
  socialProof1: SocialProof1 as ComponentType<Record<string, unknown>>,
  eventDetails1: EventDetails1 as ComponentType<Record<string, unknown>>,
  videoSection1: VideoSection1 as ComponentType<Record<string, unknown>>,
  bulletSection1: BulletSection1 as ComponentType<Record<string, unknown>>,
  resourceSection1: ResourceSection1 as ComponentType<Record<string, unknown>>,
  formSection1: FormSection1 as ComponentType<Record<string, unknown>>,
  divider1: Divider1 as ComponentType<Record<string, unknown>>,
  footer1: Footer1 as ComponentType<Record<string, unknown>>,
  header2: Header2 as ComponentType<Record<string, unknown>>,
  addEventToCalendar1: AddEventToCalendar1 as ComponentType<Record<string, unknown>>,
  footer2: Footer2 as ComponentType<Record<string, unknown>>,
  invitationSection1: InvitationSection1 as ComponentType<Record<string, unknown>>,
};

export function resolveBlockComponent(type: string) {
  const Component = BLOCK_COMPONENTS[type];
  if (Component) return Component;
  if (process.env.NODE_ENV !== "production") {
    throw new Error(`[registry/component] Unknown block type "${type}"`);
  }
  return null;
}
