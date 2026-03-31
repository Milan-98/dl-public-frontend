import { Hero } from "@/components/boost-registration/Hero";
import { Divider } from "@/components/boost-registration/Divider";
import { SocialProof } from "@/components/boost-registration/SocialProof";
export function BoostRegistrationInvitation() {
  return (
    <div className={`bg-[#d6e0f5]`}>
      {/* Invitation Header */}
      <div className="text-[#414651] text-base text-center">
        A personal invitation, just for you
      </div>
      {/* Main Section */}
      <div className="bg-white p-5 sm:p-12 w-[90%] max-w-[634px] border  border-[#E9EAEB] rounded-xl shadow-sm min-h-screen  mx-auto">
        <Hero />
        <Divider />
        <SocialProof />
      </div>
    </div>
  );
}
