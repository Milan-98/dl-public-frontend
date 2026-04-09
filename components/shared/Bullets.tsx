import { LucideIcon } from "lucide-react";
import { renderPreviewMarkedText } from "@/registry/previewMarkedText";

export function Bullets({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex justify-start gap-2 text-sm text-[#414651]">
      <Icon className="mt-1 size-3 text-(--theme-primary)" />
      {renderPreviewMarkedText(title)}
    </div>
  );
}
