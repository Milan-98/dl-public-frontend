import { EventDetailCard } from "./EventDetailCard";
import { getLucideIcon } from "@/utils/lucideIcon";
import type { GetBoostRegistrationInvitation } from "@/pages/event/boost-registration/Invitation";

type EventDetailProps = GetBoostRegistrationInvitation["data"]["eventDetail"];

export function EventDetail({ title, items }: EventDetailProps) {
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
