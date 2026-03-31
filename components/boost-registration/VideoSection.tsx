import { VideoPlayer } from "../shared/VideoPlayer";

export function VideoSection() {
  return (
    <div>
      <div className="text-lg font-medium text-[#181D27] mb-2">A personal message for you, Aarav</div>
      <div className="text-sm text-[#414651] mb-6">Priya recorded this short invitation to personally invite you.</div>
      <VideoPlayer />
    </div>
  );
}
