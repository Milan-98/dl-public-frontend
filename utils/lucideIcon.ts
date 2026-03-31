import { CircleHelp, type LucideIcon } from "lucide-react";
import * as LucideIcons from "lucide-react";

export function getLucideIcon(iconName?: string): LucideIcon {
  if (!iconName) return CircleHelp;

  const icon = (LucideIcons as Record<string, unknown>)[iconName];

  if (typeof icon === "function" || (typeof icon === "object" && icon !== null)) {
    return icon as LucideIcon;
  }

  return CircleHelp;
}
