import { renderPreviewMarkedText, stripPreviewMarks } from "@/registry/previewMarkedText";
import { fontBrittanySignature, fontRecoleta } from "@/utils/fonts";
import Image from "next/image";

export type Header1Props = {
  avatarSrc1: string;
  avatarSrc2: string;
  headlineText: string;
  title: string;
  description: string;
};

export function Header1({ avatarSrc1, avatarSrc2, headlineText, title, description }: Header1Props) {
  return (
    <div>
      {/* profile picture */}
      <div className="flex items-center justify-between">
        <Image
          src={avatarSrc1}
          alt={stripPreviewMarks(headlineText)}
          className=" mb-6 rounded-full border-[#00000014] bg-[#C1D3BB]"
          width={64}
          height={64}
        />
        <Image
          src={avatarSrc2}
          alt={stripPreviewMarks(headlineText)}
          className=" mb-6 rounded-full border-[#00000014] bg-[#C1D3BB]"
          width={64}
          height={64}
        />
      </div>
      {/* name */}
      <h1
        className={`${fontBrittanySignature.className} mb-6 text-center text-5xl text-(--theme-primary) sm:py-4 sm:text-6xl`}
      >
        {renderPreviewMarkedText(headlineText)}
      </h1>
      <h2
        className={`${fontRecoleta.className} mb-4 text-center text-2xl text-[#181D27] sm:mb-6 sm:text-3xl`}
      >
        {renderPreviewMarkedText(title)}
      </h2>
      <p className="sm:text-md text-center text-[#414651]">
        {renderPreviewMarkedText(description)}
      </p>
    </div>
  );
}
