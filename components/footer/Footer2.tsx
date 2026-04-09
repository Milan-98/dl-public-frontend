import { LucideIcon } from "lucide-react";
import { renderPreviewMarkedText } from "@/registry/previewMarkedText";
import { WhiteButtonWithIcon } from "../shared/buttons/WhiteButtonWithIcon";
import { getLucideIcon } from "@/utils/lucideIcon";

export type Footer2Props = {
  title: string;
  description: string;
  buttonText1: string;
  buttonText2: string;
  buttonIcon1: string;
  buttonIcon2: string;
  footertext: string;
};
export function Footer2({
  title,
  description,
  buttonText1,
  buttonText2,
  buttonIcon1,
  buttonIcon2,
  footertext,
}: Footer2Props) {
  return (
    <footer className="">
      <div className="mb-2 text-lg font-medium text-[#181D27]">{renderPreviewMarkedText(title)}</div>
      <p className="mb-6 text-sm text-[#414651]">{renderPreviewMarkedText(description)}</p>
      <div className="gap-3 sm:gap-6 grid sm:grid-cols-2">
        <WhiteButtonWithIcon icon={getLucideIcon(buttonIcon1) as LucideIcon} text={buttonText1} />
        <WhiteButtonWithIcon icon={getLucideIcon(buttonIcon2) as LucideIcon} text={buttonText2} />
      </div>
      <p className="mt-6 text-sm text-[#414651]">{renderPreviewMarkedText(footertext)}</p>
    </footer>
  );
}
