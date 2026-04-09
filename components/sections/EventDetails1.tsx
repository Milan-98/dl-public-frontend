import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { renderPreviewMarkedText } from "@/registry/previewMarkedText";
import { getLucideIcon } from "@/utils/lucideIcon";
export type EventDetailsCard1Props = {
    icon: string;
    title: string;
    subtitle: string;
    link?: string;
  };

  export type EventDetails1Props = {
    title: string;
    items: EventDetailsCard1Props[];
  };

function EventDetailsCard1({ icon, title, subtitle, link }: EventDetailsCard1Props) {
  const Icon = getLucideIcon(icon) as LucideIcon;

  return (
    <div className="flex items-center gap-3">
      <div className="w-fit rounded-xl bg-[#F5F5F5] p-3">
        <Icon className="size-5 text-[#717680]" />
      </div>
      <div>
        <div className="text-sm uppercase text-[#535862]">{renderPreviewMarkedText(title)}</div>
        {link ? (
          <Link href={link} className="text-sm font-medium text-(--theme-primary)" target="_blank">
            {renderPreviewMarkedText(subtitle)}
          </Link>
        ) : (
          <div className="text-sm font-medium">{renderPreviewMarkedText(subtitle)}</div>
        )}
      </div>
    </div>
  );
}

export function EventDetails1({ title, items }: EventDetails1Props) {
  return (
    <div>
      <div className="mb-6 text-lg font-medium">{renderPreviewMarkedText(title)}</div>
      <div className="grid sm:grid-cols-2 gap-6">
        {items.map((item, index) => (
          <EventDetailsCard1 key={`${item.title}-${index}`} {...item} />
        ))}
      </div>
    </div>
  );
}
