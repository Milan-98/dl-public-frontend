import { Resources } from "../shared/Resources";
import { Download, FileHeart } from "lucide-react";
export function AdditionalResources() {
  return (
    <div>
      <div className="mb-2 text-lg font-medium text-[#181D27]">
        We&apos;ve also prepared something for you
      </div>
      <div className="mb-6 text-sm text-[#414651]">
        As part of this invitation, we&apos;ve shared a resource many product leaders find useful
        before attending.
      </div>
      <Resources mainIcon={FileHeart} actionIcon={Download} title="The Product Leadership Playbook 2026" subtitle="A curated guide covering emerging product leadership trends, AI transformation strategies, and modern product frameworks." buttonText="Download the playbook" />
    </div>
  );
}
