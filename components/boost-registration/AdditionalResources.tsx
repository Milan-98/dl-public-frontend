import { Resources } from "../shared/Resources";
import { getLucideIcon } from "@/utils/lucideIcon";
import type { GetBoostRegistrationInvitation } from "@/pages/event/boost-registration/Invitation";

type AdditionalResourcesProps = GetBoostRegistrationInvitation["data"]["additionalResources"];

export function AdditionalResources({ title, description, resource }: AdditionalResourcesProps) {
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
