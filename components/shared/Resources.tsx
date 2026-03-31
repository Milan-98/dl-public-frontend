import { LucideIcon } from "lucide-react";

export function Resources({
  mainIcon: MainIcon,
  actionIcon: ActionIcon,
  title,
  subtitle,
  buttonText,
}: {
  mainIcon: LucideIcon;
  actionIcon: LucideIcon;
  title: string;
  subtitle: string;
  buttonText: string;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-[#F4EBFF] bg-[#FCFAFF] p-6">
      <div className="h-fit rounded-xl bg-[#F4EBFF] p-3">
        <MainIcon className="size-5 text-[#6941C6]" />
      </div>
      <div>
        <div className="mb-1 text-sm font-medium text-[#181D27]">{title}</div>
        <div className="mb-4 text-sm text-[#414651]">{subtitle}</div>
        <button
          className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D5D7DA] bg-white px-4 py-2.5 text-sm font-medium text-[#414651] shadow-sm duration-300 hover:bg-slate-50"
          type="button"
        >
          <ActionIcon className="size-5 text-[#A4A7AE]" />
          {buttonText}
        </button>
      </div>
    </div>
  );
}
