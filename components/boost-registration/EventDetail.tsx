import { EventDetailCard } from "./EventDetailCard";
import { getLucideIcon } from "@/utils/lucideIcon";
import type { EventDetail1Props } from "./types";

export function EventDetail({ title, items }: EventDetail1Props) {
  return (
    <div>
      <div className="mb-6 text-lg font-medium">{title}</div>
      <div className="grid grid-cols-2 gap-6">
        {items.map((eventDetail) => (
          <EventDetailCard
            key={`${eventDetail.title}-${eventDetail.subtitle}`}
            icon={getLucideIcon(eventDetail.icon)}
            title={eventDetail.title}
            subtitle={eventDetail.subtitle}
            link={eventDetail.link}
          />
        ))}
      </div>
    </div>
  );
}
