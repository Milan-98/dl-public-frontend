import { Bullets } from "../shared/Bullets";
import { getLucideIcon } from "@/utils/lucideIcon";
import type { BulletPoints1Props } from "./types";

export function BulletPoints({
  bulletPoints,
  title,
}: BulletPoints1Props) {
  return (
    <div>
      <div className="mb-6 text-lg font-medium text-[#181D27]">{title}</div>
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
