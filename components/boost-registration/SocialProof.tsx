import Image from "next/image";
export function SocialProof() {
  return (
    <div className="space-y-6">
      <div className="text-lg font-medium">
        38 other product leaders from Google, Uber and Microsoft are already attending this event
      </div>
      <div className="flex">
        <Image
          src="https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg"
          alt="Google"
          width={40}
          height={40}
          className="rounded-full border border-[#00000014] outline outline-offset-1 outline-white"
        />
        <Image
          src="https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg"
          alt="Google"
          width={40}
          height={40}
          className="-ml-3 rounded-full border border-[#00000014] shadow-sm shadow-white"
        />
        <Image
          src="https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg"
          alt="Google"
          width={40}
          height={40}
          className="-ml-3 rounded-full border border-[#00000014] shadow-sm shadow-white"
        />
        <Image
          src="https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg"
          alt="Google"
          width={40}
          height={40}
          className="-ml-3 rounded-full border border-[#00000014] shadow-sm shadow-white"
        />
        <Image
          src="https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg"
          alt="Google"
          width={40}
          height={40}
          className="-ml-3 rounded-full border border-[#00000014] shadow-sm shadow-white"
        />
        <div className="-ml-3 flex size-10 items-center justify-center rounded-full border border-[#00000014] bg-[#F5F5F5] font-medium text-[#717680] shadow-sm shadow-white">
          +5
        </div>
      </div>
      <div className="text-sm text-[#414651]">
        You might know some of them. Join fellow product leaders who have already confirmed their
        spot.
      </div>
    </div>
  );
}
