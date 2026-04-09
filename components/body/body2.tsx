import { ChevronsDownIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

type Body2Props = {
  children: ReactNode;
  primary?: string;
  secondary?: string;
  background?: string;
};

export function Body2({ children, primary = "#6941C6", secondary = "#414651" }: Body2Props) {
  return (
    // this body where just user info shown and on scroll down we show the different screen
    <div
      className="flex h-screen items-center justify-center"
      style={
        {
          "--theme-primary": primary,
          "--theme-primary-soft": "color-mix(in srgb, var(--theme-primary) 20%, white)",
          "--theme-secondary": secondary,
        } as CSSProperties
      }
    >
      <div className="flex w-full max-w-[90%] flex-col items-center justify-between h-screen  sm:max-w-[80%] md:max-w-[70%] lg:max-w-[50%]">
        <div>
        </div>
        {children}
        <div className="text-sm mb-4 font-medium text-[#535862] grid place-items-center gap-2">
          <ChevronsDownIcon className="size-6 rotate-180 animate-bounce" />
          Scroll to explore
        </div>
      </div>
    </div>
  );
}
