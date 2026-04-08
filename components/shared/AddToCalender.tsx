import { LucideIcon } from "lucide-react";
import { WhiteButton } from "../shared/buttons/WhiteButton";

export type AddToCalendarProps = {
  MainIcon: LucideIcon;
  title: string;
  time: string;
  location: string;
  buttonText1: string;
  buttonText2: string;
  buttonText3: string;
};

export function AddToCalendar({
  MainIcon,
  title,
  time,
  location,
  buttonText1,
  buttonText2,
  buttonText3,
}: AddToCalendarProps) {


  return (
    <div
      className="grid gap-4 rounded-xl border p-6"
      style={{
        borderColor: "color-mix(in srgb, var(--theme-primary) 16%, white)",
        backgroundColor: "color-mix(in srgb, var(--theme-primary) 6%, white)",
      }}
    >
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div
          className="h-fit w-fit rounded-xl p-3"
          style={{ backgroundColor: "color-mix(in srgb, var(--theme-primary) 16%, white)" }}
        >
          <MainIcon className="size-5 text-(--theme-primary)" />
        </div>
        <div>
          <div className="mb-1 text-sm font-medium text-[#181D27]">{title}</div>
          <div className="text-sm text-[#414651]">
            {time} · {location}
          </div>
        </div>
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <WhiteButton>{buttonText1}</WhiteButton>
        <WhiteButton>{buttonText2}</WhiteButton>
        <WhiteButton>{buttonText3}</WhiteButton>
      </div>
    </div>
  );
}
