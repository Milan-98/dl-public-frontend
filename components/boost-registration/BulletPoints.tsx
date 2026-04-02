import { Bullets } from "../shared/Bullets";
import { getLucideIcon } from "@/utils/lucideIcon";
import type { GetBoostRegistrationInvitation } from "@/pages/event/boost-registration/Invitation";

export function BulletPoints({
  bulletPoints,
  title,
}: {
  bulletPoints: GetBoostRegistrationInvitation["data"]["bulletSections"][number]["bulletPoints"];
  title: GetBoostRegistrationInvitation["data"]["bulletSections"][number]["title"];
}) {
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
