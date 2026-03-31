import Image from "next/image";
import { fontBrittanySignature, fontRecoleta } from "@/utils/fonts";
export function Hero() {
  return (
    <div>
      {/* profile picture */}
      <Image
        src="https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg"
        alt="Hero"
        className="mx-auto mb-6 rounded-full border-[#00000014] bg-[#C1D3BB]"
        width={64}
        height={64}
      />
      {/* name */}
      <h1
        className={`${fontBrittanySignature.className} mb-6 text-center text-5xl text-[#6941C6] sm:py-4 sm:text-6xl`}
      >
        Venkatesh Reddy!
      </h1>
      <h2
        className={`${fontRecoleta.className} mb-4 text-center text-2xl text-[#181D27] sm:mb-6 sm:text-3xl`}
      >
        You're invited to Product Leaders Forum Bangalore 2026
      </h2>
      <p className="text-center text-[#414651] sm:text-md">
        A curated gathering of product leaders shaping the next decade of product innovation, AI,
        and digital experiences.
      </p>
    </div>
  );
}
