import { LucideIcon } from "lucide-react";
import { getLucideIcon } from "@/utils/lucideIcon";
import { AddToCalendar } from "../shared/AddToCalender";

export type AddEventToCalendar1Props = {
  MainIcon: string;
  sectionTitle: string;
  title: string;
  time: string;
  location: string;
  buttonText1: string;
  buttonText2: string;
  buttonText3: string;
};

export function AddEventToCalendar1({
  sectionTitle,
  MainIcon,
  title,
  time,
  location,
  buttonText1,
  buttonText2,
  buttonText3,
}: AddEventToCalendar1Props) {
  return (
    <div>
      <div className="mb-6 text-lg font-medium">{sectionTitle}</div>
      <AddToCalendar
        MainIcon={getLucideIcon(MainIcon) as LucideIcon}
        title={title}
        time={time}
        location={location}
        buttonText1={buttonText1}
        buttonText2={buttonText2}
        buttonText3={buttonText3}
      />
    </div>
  );
}
