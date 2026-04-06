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
import { GetBoostRegistrationInvitation } from ".";

export function BoostRegistrationInvitation({
  surfaceData,
}: {
  surfaceData: GetBoostRegistrationInvitation;
}) {
  const data = surfaceData.data;
  const { primary, secondary } = data.theme;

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
      <div className="text-center text-base text-(--theme-secondary)">{data.HeadText}</div>
      {/* Main Section */}
      <div className="mx-auto min-h-screen w-[90%] max-w-[634px] rounded-xl border border-[#E9EAEB] bg-white p-5 shadow-sm sm:p-12">
        <Hero {...data.hero} />
        <Divider />
        <SocialProof {...data.socialProof} />
        <Divider />
        <EventDetail {...data.eventDetail} />
        <Divider />
        <VideoSection {...data.videoSection} />
        <Divider />
        {data.bulletSections.map((bulletSection) => (
          <Fragment key={bulletSection.title}>
            <BulletPoints bulletPoints={bulletSection.bulletPoints} title={bulletSection.title} />
            <Divider />
          </Fragment>
        ))}
        <AdditionalResources {...data.additionalResources} />
        <Divider />
        <FormSection {...data.formSection} />
        <Divider />
      </div>
    </div>
  );
}
