import { Divider } from "@/components/boost-registration/Divider";
import { Hero } from "@/components/boost-registration/Hero";
import { SocialProof } from "@/components/boost-registration/SocialProof";
export function BoostRegistrationInvitation() {
  return (
    <div className={`bg-[#d6e0f5]`}>
      {/* Invitation Header */}
      <div className="text-center text-[#414651] text-base">
        A personal invitation, just for you
      </div>

      {/* Main Section */}
      <div className="mx-auto min-h-screen w-[90%] max-w-[634px] rounded-xl border border-[#E9EAEB] bg-white p-5 shadow-sm sm:p-12">
        <Hero />
        <Divider />
        <SocialProof />
      </div>
    </div>
  );
}
