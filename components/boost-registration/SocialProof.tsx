import Image from "next/image";
import type { GetBoostRegistrationInvitation } from "@/pages/event/boost-registration/Invitation";

type SocialProofProps = GetBoostRegistrationInvitation["data"]["socialProof"];

export function SocialProof({
  title,
  avatarSrcs,
  description,
}: SocialProofProps) {
  const maxVisibleAvatars = 5;
  const visibleAvatars = avatarSrcs.slice(0, maxVisibleAvatars).map((src) => ({ src, key: src }));
  const remainingCount = Math.max(avatarSrcs.length - maxVisibleAvatars, 0);

  return (
    <div className="space-y-6">
      <div className="text-lg font-medium">{title}</div>
      <div className="flex">
        {visibleAvatars.map((avatar, index) => (
          <Image
            key={avatar.key}
            src={avatar.src}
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
      <div className="text-sm text-[#414651]">{description}</div>
    </div>
  );
}
