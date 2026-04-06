import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { getLucideIcon } from "@/utils/lucideIcon";
import type { InfoItem1Props, InfoItemCard1Props } from "./registry/types";

function InfoItemCard1({ icon, title, subtitle, link }: InfoItemCard1Props) {
  const Icon = getLucideIcon(icon) as LucideIcon;

  return (
    <div className="flex items-center gap-3">
      <div className="w-fit rounded-xl bg-[#F5F5F5] p-3">
        <Icon className="size-5 text-[#717680]" />
      </div>
      <div>
        <div className="text-sm uppercase text-[#535862]">{title}</div>
        {link ? (
          <Link href={link} className="text-sm font-medium text-(--theme-primary)" target="_blank">
            {subtitle}
          </Link>
        ) : (
          <div className="text-sm font-medium">{subtitle}</div>
        )}
      </div>
    </div>
  );
}

export function InfoItem1({ title, items }: InfoItem1Props) {
  return (
    <div>
      <div className="mb-6 text-lg font-medium">{title}</div>
      <div className="grid grid-cols-2 gap-6">
        {items.map((item, index) => (
          <InfoItemCard1 key={`${item.title}-${index}`} {...item} />
        ))}
      </div>
    </div>
  );
}
