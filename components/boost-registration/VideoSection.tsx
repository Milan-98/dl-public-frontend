import { VideoPlayer } from "../shared/VideoPlayer";
import type { VideoSection1Props } from "./types";

export function VideoSection({ title, description }: VideoSection1Props) {
  return (
    <div>
      <div className="mb-2 text-lg font-medium text-[#181D27]">{title}</div>
      <div className="mb-6 text-sm text-[#414651]">{description}</div>
      <VideoPlayer />
    </div>
  );
}
