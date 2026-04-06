import { Resources } from "../shared/Resources";
import { getLucideIcon } from "@/utils/lucideIcon";
import type { AdditionalResources1Props } from "./types";

export function AdditionalResources({ title, description, resource }: AdditionalResources1Props) {
  return (
    <div>
      <div className="mb-2 text-lg font-medium text-[#181D27]">{title}</div>
      <div className="mb-6 text-sm text-[#414651]">{description}</div>
      <Resources
        mainIcon={getLucideIcon(resource.mainIcon)}
        actionIcon={getLucideIcon(resource.actionIcon)}
        title={resource.title}
        subtitle={resource.subtitle}
        buttonText={resource.buttonText}
      />
    </div>
  );
}
