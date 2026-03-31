import Image from "next/image";
export function SocialProof() {
  return (
    <div>
      <div>
        38 other product leaders from Google, Uber and Microsoft are already attending this event
      </div>
      <div className="flex">
        <Image
          src="https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg"
          alt="Google"
          width={40}
          height={40}
          className="ml-2 rounded-full border border-[#00000014] outline outline-white outline-offset-1"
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
    </div>
  );
}
