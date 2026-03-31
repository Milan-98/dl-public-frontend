import { Divider, Hero, SocialProof, EventDetail } from "@/components/boost-registration";
export function BoostRegistrationInvitation() {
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
      </div>
    </div>
  );
}
