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
import { CircleCheck } from "lucide-react";
export function BoostRegistrationInvitation() {
  const bulletPoints = {
    title: "Why product leaders are attending",
    bulletPoints: [
    {
      icon: CircleCheck,
      title: "Learn how leading product teams are navigating AI product transformation",
    },
    {
      icon: CircleCheck,
      title: "Discover practical frameworks used by top product leaders",
    },
    {
      icon: CircleCheck,
      title: "Hear real stories from companies building globally competitive products",
    },
    {
      icon: CircleCheck,
      title: "Build relationships with experienced product leaders across industries",
    },
  ],
};

  const bulletPoints2 = {
    title: "What you'll experience",
    bulletPoints: [
      {
        icon: CircleCheck,
        title: "Learn how leading product teams are navigating AI product transformation",
      },
      {
        icon: CircleCheck,
        title: "Discover practical frameworks used by top product leaders",
      },
      {
        icon: CircleCheck,
        title: "Hear real stories from companies building globally competitive products",
      },
      {
        icon: CircleCheck,
        title: "Build relationships with experienced product leaders across industries",
      },
    ],
  };

  return (
    <div className={`bg-[#d6e0f5]`}>
      {/* Invitation Header */}
      <div className="text-center text-base text-[#414651]">
        A personal invitation, just for you
      </div>

      {/* Main Section */}
      <div className="mx-auto min-h-screen w-[90%] max-w-[634px] rounded-xl border border-[#E9EAEB] bg-white p-5 shadow-sm sm:p-12">
        <Hero />
        <Divider />
        <SocialProof />
        <Divider />
        <EventDetail />
        <Divider />
        <VideoSection />
        <Divider />
        <BulletPoints bulletPoints={bulletPoints.bulletPoints} title={bulletPoints.title} />
        <Divider />
        <BulletPoints bulletPoints={bulletPoints2.bulletPoints} title={bulletPoints2.title} />
        <Divider />
        <AdditionalResources />
        <Divider />
        <FormSection />
        <Divider />
      </div>
    </div>
  );
}
