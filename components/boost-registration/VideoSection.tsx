import { VideoPlayer } from "../shared/VideoPlayer";
import type { GetBoostRegistrationInvitation } from "@/pages/event/boost-registration/Invitation";

type VideoSectionProps = GetBoostRegistrationInvitation["data"]["videoSection"];

export function VideoSection({ title, description }: VideoSectionProps) {
  return (
    <div>
      <div className="mb-2 text-lg font-medium text-[#181D27]">{title}</div>
      <div className="mb-6 text-sm text-[#414651]">{description}</div>
      <VideoPlayer />
    </div>
  );
}
