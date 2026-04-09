import { renderPreviewMarkedText } from "@/registry/previewMarkedText";
import { Bullets } from "../shared/Bullets";
import { getLucideIcon } from "@/utils/lucideIcon";
export type BulletSection1Props = {
  title: string;
  bulletPoints: {
    icon: string;
    title: string;
  }[];
};

export function BulletSection1({
  bulletPoints,
  title,
}: BulletSection1Props) {
  return (
    <div>
      <div className="mb-6 text-lg font-medium text-[#181D27]">{renderPreviewMarkedText(title)}</div>
      <div className="space-y-2">
        {bulletPoints.map((bulletPoint) => (
          <Bullets
            key={bulletPoint.title}
            icon={getLucideIcon(bulletPoint.icon)}
            title={bulletPoint.title}
          />
        ))}
      </div>
    </div>
  );
}
