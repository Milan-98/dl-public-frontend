import type { InputHTMLAttributes } from "react";

type FormInputProps = {
  id: string;
  label: string;
  error?: string;
  variant?: "outlined";
  size?: "sm" | "md" | "lg";
} & Omit<InputHTMLAttributes<HTMLInputElement>, "size">;

const sizeClassMap = {
  sm: "px-3 py-2 text-sm",
  md: "px-3 py-2.5 text-sm",
  lg: "px-4 py-3 text-base",
} as const;

export function FormInput({
  id,
  label,
  error,
  variant = "outlined",
  size = "md",
  className,
  ...props
}: FormInputProps) {
  const variantClass =
    variant === "outlined"
      ? "border bg-white"
      : "border bg-white";

  const inputClassName = [
    "w-full rounded-lg text-[#181D27] outline-none transition duration-200",
    variantClass,
    sizeClassMap[size],
    "placeholder:text-[#717680]",
    error
      ? "border-[#F04438] focus:border-[#F04438] focus:ring-2 focus:ring-[#FEE4E2]"
      : "border-[#D5D7DA] focus:border-(--theme-primary) focus:ring-1 focus:ring-(--theme-primary-soft)",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="hidden text-sm font-medium text-(--theme-secondary)">
        {label}
      </label>
      <input id={id} className={inputClassName} {...props} />
      {error ? <p className="text-xs text-[#D92D20]">{error}</p> : null}
    </div>
  );
}
