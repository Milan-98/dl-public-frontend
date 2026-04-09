import { renderPreviewMarkedText } from "@/registry/previewMarkedText";
import { Resources } from "../shared/Resources";
import { getLucideIcon } from "@/utils/lucideIcon";
export type ResourceSection1Props = {
  title: string;
  description: string;
  resource: {
    mainIcon: string;
    actionIcon: string;
    title: string;
    subtitle: string;
    buttonText: string;
  };
};

export function ResourceSection1({ title, description, resource }: ResourceSection1Props) {
  return (
    <div>
      <div className="mb-2 text-lg font-medium text-[#181D27]">{renderPreviewMarkedText(title)}</div>
      <div className="mb-6 text-sm text-[#414651]">{renderPreviewMarkedText(description)}</div>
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
