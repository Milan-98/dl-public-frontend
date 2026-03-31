import Image from "next/image";
import { fontBrittanySignature, fontRecoleta } from "@/utils/fonts";
export function Hero() {
  return (
    <div>
      {/* profile picture */}
      <Image
        src="https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg"
        alt="Hero"
        className="rounded-full bg-[#C1D3BB] border-[#00000014] mx-auto mb-6"
        width={64}
        height={64}
      />
      {/* name */}
      <h1
        className={`${fontBrittanySignature.className} text-[#6941C6] text-5xl sm:text-6xl text-center sm:py-4 mb-6`}
      >
        Venkatesh Reddy!
      </h1>
      <h2
        className={`${fontRecoleta.className} sm:text-3xl text-2xl text-center text-[#181D27] mb-4 sm:mb-6`}
      >
        You're invited to Product Leaders Forum Bangalore 2026
      </h2>
      <p className="sm:text-md  text-[#414651] text-center">
        A curated gathering of product leaders shaping the next decade of product innovation, AI,
        and digital experiences.
      </p>
    </div>
  );
}
