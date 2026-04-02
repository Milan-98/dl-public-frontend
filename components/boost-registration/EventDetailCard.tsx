import {LucideIcon } from "lucide-react";
import Link from "next/link";

export function EventDetailCard({ icon: Icon, title, subtitle, link }: { icon: LucideIcon, title: string, subtitle: string, link: string | undefined }) {
    return (
        <div className="flex items-center gap-3">
        <div className="w-fit rounded-xl bg-[#F5F5F5] p-3">
          <Icon className="size-5 text-[#717680]" />
        </div>
        <div>
          <div className="text-sm text-[#535862] uppercase">{title}</div>
          {link && (
            <Link href={link} className="text-sm font-medium text-(--theme-primary)" target="_blank">
              {subtitle}
            </Link>
          )}
          {!link && (
            <div className="text-sm font-medium ">
              {subtitle}
            </div>
          )}
        </div>
      </div>
    )
}
