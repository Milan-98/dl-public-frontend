import {
  Divider,
  Hero,
  SocialProof,
  EventDetail,
  VideoSection,
  BulletPoints,
  AdditionalResources,
  FormSection,
} from "@/components/boost-registration";
import { Fragment, type CSSProperties } from "react";
import { getBoostRegistrationInvitation } from "./data";

export function BoostRegistrationInvitation() {
  const invitationData = getBoostRegistrationInvitation.data;
  const { primary, secondary } = invitationData.theme;

  return (
    <div
      style={
        {
          background: primary,
          "--theme-primary": primary,
          "--theme-primary-soft": "color-mix(in srgb, var(--theme-primary) 20%, white)",
          "--theme-secondary": secondary,
        } as CSSProperties
      }
    >
      {/* Invitation Header */}
      <div className="text-center text-base text-(--theme-secondary)">{invitationData.HeadText}</div>
      {/* Main Section */}
      <div className="mx-auto min-h-screen w-[90%] max-w-[634px] rounded-xl border border-[#E9EAEB] bg-white p-5 shadow-sm sm:p-12">
        <Hero {...invitationData.hero} />
        <Divider />
        <SocialProof {...invitationData.socialProof} />
        <Divider />
        <EventDetail {...invitationData.eventDetail} />
        <Divider />
        <VideoSection {...invitationData.videoSection} />
        <Divider />
        {invitationData.bulletSections.map((bulletSection) => (
          <Fragment key={bulletSection.title}>
            <BulletPoints bulletPoints={bulletSection.bulletPoints} title={bulletSection.title} />
            <Divider />
          </Fragment>
        ))}
        <AdditionalResources {...invitationData.additionalResources} />
        <Divider />
        <FormSection {...invitationData.formSection} />
        <Divider />
      </div>
    </div>
  );
}
