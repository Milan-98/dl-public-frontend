import { renderPreviewMarkedText } from "@/registry/previewMarkedText";
import Image from "next/image";

export type SocialProof1Props = {
  title: string;
  avatarSrcs: string[];
  description: string;
};
export function SocialProof1({ title, avatarSrcs, description }: SocialProof1Props) {
  const maxVisibleAvatars = 5;
  const visibleAvatars = avatarSrcs.slice(0, maxVisibleAvatars);
  const remainingCount = Math.max(avatarSrcs.length - maxVisibleAvatars, 0);

  return (
    <div className="space-y-6">
      <div className="text-lg font-medium">{renderPreviewMarkedText(title)}</div>
      <div className="flex">
        {visibleAvatars.map((avatarSrc, index) => (
          <Image
            key={`${avatarSrc}-${index}`}
            src={avatarSrc}
            alt={`Avatar ${index + 1}`}
            width={40}
            height={40}
            className={
              index === 0
                ? "rounded-full border border-[#00000014] outline outline-offset-1 outline-white"
                : "-ml-3 rounded-full border border-[#00000014] shadow-sm shadow-white"
            }
          />
        ))}
        {remainingCount > 0 && (
          <div className="-ml-3 flex size-10 items-center justify-center rounded-full border border-[#00000014] bg-[#F5F5F5] font-medium text-[#717680] shadow-sm shadow-white">
            +{remainingCount}
          </div>
        )}
      </div>
      <div className="text-sm text-[#414651]">{renderPreviewMarkedText(description)}</div>
    </div>
  );
}
