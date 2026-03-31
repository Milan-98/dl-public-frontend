import { LucideIcon } from "lucide-react";
import { Bullets } from "../shared/Bullets";


export function BulletPoints({ bulletPoints, title }: { bulletPoints: { icon: LucideIcon; title: string }[]; title: string }) {
  return (
    <div>
      <div className="mb-6 text-lg font-medium text-[#181D27]">
        Why product leaders are attending
      </div>
      <div className="space-y-2">
        {bulletPoints.map((bulletPoint) => (
          <Bullets key={bulletPoint.title} icon={bulletPoint.icon} title={bulletPoint.title} />
        ))}
      </div>
    </div>
  );
}
