import type { CSSProperties, ReactNode } from "react";

type Body1Props = {
  children: ReactNode;
  primary?: string;
  secondary?: string;
  background?: string;
  titleText?: string;
};

export function Body1({
  children,
  primary = "#6941C6",
  secondary = "#414651",
  background = "#6941C6",
  titleText,
}: Body1Props) {
  return (
    <div className="py-3"
      style={
        {
          background,
          "--theme-primary": primary,
          "--theme-primary-soft": "color-mix(in srgb, var(--theme-primary) 20%, white)",
          "--theme-secondary": secondary,
        } as CSSProperties
      }
    >
      {titleText && <div className="text-center text-base text-(--theme-secondary) pb-3">{titleText}</div>}
      <div className="mx-auto min-h-screen w-[90%] max-w-[634px] rounded-xl border border-[#E9EAEB] bg-white p-5 shadow-sm sm:p-12">
        {children}
      </div>
    </div>
  );
}
