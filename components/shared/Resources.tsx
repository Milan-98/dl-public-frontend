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
    <div
      className="flex gap-3 rounded-xl border p-6"
      style={{
        borderColor: "color-mix(in srgb, var(--theme-primary) 16%, white)",
        backgroundColor: "color-mix(in srgb, var(--theme-primary) 6%, white)",
      }}
    >
      <div
        className="h-fit rounded-xl p-3"
        style={{ backgroundColor: "color-mix(in srgb, var(--theme-primary) 16%, white)" }}
      >
        <MainIcon className="size-5 text-(--theme-primary)" />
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
