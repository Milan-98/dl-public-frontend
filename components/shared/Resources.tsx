import { LucideIcon } from "lucide-react";
import { renderPreviewMarkedText } from "@/registry/previewMarkedText";
import { Button } from "./Button";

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
      className="flex flex-col sm:flex-row gap-3 rounded-xl border p-6"
      style={{
        borderColor: "color-mix(in srgb, var(--theme-primary) 16%, white)",
        backgroundColor: "color-mix(in srgb, var(--theme-primary) 6%, white)",
      }}
    >
      <div
        className="h-fit w-fit rounded-xl p-3"
        style={{ backgroundColor: "color-mix(in srgb, var(--theme-primary) 16%, white)" }}
      >
        <MainIcon className="size-5 text-(--theme-primary)" />
      </div>
      <div>
        <div className="mb-1 text-sm font-medium text-[#181D27]">{renderPreviewMarkedText(title)}</div>
        <div className="mb-4 text-sm text-[#414651]">{renderPreviewMarkedText(subtitle)}</div>
        <Button className="cursor-pointer gap-1.5 rounded-lg border border-[#D5D7DA] bg-white px-4 py-2.5 text-sm font-medium text-[#414651] shadow-sm hover:bg-slate-50">
          <ActionIcon className="size-5 text-[#A4A7AE]" />
          {renderPreviewMarkedText(buttonText)}
        </Button>
      </div>
    </div>
  );
}
