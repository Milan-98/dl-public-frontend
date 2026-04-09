import { renderPreviewMarkedText, stripPreviewMarks } from "@/registry/previewMarkedText";
import { fontBrittanySignature, fontRecoleta } from "@/utils/fonts";
import Image from "next/image";

export type InvitationSection1Props = {
  avatarSrc: string;
  headlineText: string;
  title: string;
  description: string;

};
export function InvitationSection1({ avatarSrc, headlineText, title, description }: InvitationSection1Props) {
  return (
    <div className="">
       {/* profile picture */}
       <Image
          src={avatarSrc}
          alt={stripPreviewMarks(headlineText)}
          className="mx-auto sm:mb-10 mb-8 rounded-full border-[#00000014] bg-[#C1D3BB]"
          width={96}
          height={96}
        />
        {/* name */}
        <h1
          className={`${fontBrittanySignature.className} sm:mb-10 mb-8 text-center text-6xl text-(--theme-primary) sm:py-4 sm:text-7xl`}
        >
          {renderPreviewMarkedText(headlineText)}
        </h1>
        <h2
          className={`${fontRecoleta.className}  mb-4 text-center text-2xl text-[#181D27] sm:mb-6 sm:text-3xl`}
        >
          {renderPreviewMarkedText(title)}
        </h2>
        <p className="sm:text-md text-center text-[#414651]">{renderPreviewMarkedText(description)}</p>
    </div>
  );
}
