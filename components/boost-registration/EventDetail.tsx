import { Building2, CalendarCheck2, Clock4, MapPin } from "lucide-react";
import { EventDetailCard } from "./EventDetailCard";

const eventDetails = [
  {
    icon: Building2,
    title: "Event",
    subtitle: "Product Leaders Forum Bangalore 2026",
    link: "https://www.productleadersforum.com/bangalore-2026",
  },
  {
    icon: CalendarCheck2,
    title: "Dates",
    subtitle: "June 14 - 15, 2026",
  },
  {
    icon: MapPin,
    title: "Venue",
    subtitle: "The Leela Palace, Bangalore",
    link: "https://www.google.com/maps/place/The+Leela+Palace+Bangalore/@12.9715987,77.5637109,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae1670c9b44e6d:0x5d8473686623f517!8m2!3d12.9715987!4d77.5658996!16s%2Fg%2F11c4022jzn?entry=ttu&g_ep=EgoyMDI2MDIyMi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    icon: Clock4,
    title: "Duration",
    subtitle: "6:00 PM - 7:00 PM",
  },
];

export function EventDetail() {
  return (
    <div>
      <div className="text-lg font-medium mb-6">Event details at a glance</div>
      <div className="grid grid-cols-2 gap-6">
        {eventDetails.map((eventDetail) => (
          <EventDetailCard
            key={eventDetail.title}
            icon={eventDetail.icon}
            title={eventDetail.title}
            subtitle={eventDetail.subtitle}
            link={eventDetail.link}
          />
        ))}
      </div>
    </div>
  );
}
