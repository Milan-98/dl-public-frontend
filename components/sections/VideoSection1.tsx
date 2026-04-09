import { renderPreviewMarkedText } from "@/registry/previewMarkedText";
import { VideoPlayer } from "../shared/VideoPlayer";

export type VideoSection1Props = {
  title: string;
  description: string;
};
export function VideoSection1({ title, description }: VideoSection1Props) {
  return (
    <div>
      <div className="mb-2 text-lg font-medium text-[#181D27]">{renderPreviewMarkedText(title)}</div>
      <div className="mb-6 text-sm text-[#414651]">{renderPreviewMarkedText(description)}</div>
      <VideoPlayer />
    </div>
  );
}
