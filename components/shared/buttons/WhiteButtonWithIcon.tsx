import { LucideIcon } from "lucide-react";

export type WhiteButtonWithIconProps = {
  icon: LucideIcon;
  text: string;
};

export function WhiteButtonWithIcon({ icon: Icon, text }: WhiteButtonWithIconProps) {
  return (
    <button className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D5D7DA] bg-white px-4 py-2 text-sm font-medium text-[#414651] shadow hover:bg-gray-50">
      <Icon className="size-4" />
      {text}
    </button>
  );
}
