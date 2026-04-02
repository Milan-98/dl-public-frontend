import Image from "next/image";
import { fontBrittanySignature, fontRecoleta } from "@/utils/fonts";
import type { GetBoostRegistrationInvitation } from "@/pages/event/boost-registration/Invitation";

type HeroProps = GetBoostRegistrationInvitation["data"]["hero"];

export function Hero({ avatarSrc, inviteeName, title, description }: HeroProps) {
  return (
    <div>
      {/* profile picture */}
      <Image
        src={avatarSrc}
        alt={inviteeName}
        className="mx-auto mb-6 rounded-full border-[#00000014] bg-[#C1D3BB]"
        width={64}
        height={64}
      />
      {/* name */}
      <h1
        className={`${fontBrittanySignature.className} mb-6 text-center text-5xl text-(--theme-primary) sm:py-4 sm:text-6xl`}
      >
        {inviteeName}
      </h1>
      <h2
        className={`${fontRecoleta.className} mb-4 text-center text-2xl text-[#181D27] sm:mb-6 sm:text-3xl`}
      >
        {title}
      </h2>
      <p className="sm:text-md text-center text-[#414651]">{description}</p>
    </div>
  );
}
