import { renderPreviewMarkedText } from "@/registry/previewMarkedText";
import { fontBrittanySignature, fontRecoleta } from "@/utils/fonts";

export type Header2Props = {
  title: string;
  description: string;
};

export function Header2({ title, description }: Header2Props) {
  return (
    <div>
      {/* name */}
      <h1
        className={`${fontBrittanySignature.className} mb-6 py-6 text-center text-6xl text-(--theme-primary) sm:text-7xl`}
      >
        {renderPreviewMarkedText(title)}
      </h1>
      <h2
        className={`${fontRecoleta.className} mb-4 text-center text-2xl text-[#181D27] sm:mb-6 sm:text-3xl`}
      >
        {renderPreviewMarkedText(description)}
      </h2>
    </div>
  );
}
