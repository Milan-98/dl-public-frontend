import { UserPlusIcon } from "lucide-react";
export type Footer1Props = {
  title?: string;
  description?: string;
  buttonText?: string;
};
export function Footer1({ title, description, buttonText }: Footer1Props) {
  return (
    <footer className="text-center">
      <div className="mb-2 text-sm font-medium text-[#181D27]">{title}</div>
      <p className="mb-4 text-sm text-[#414651]">{description}</p>
      <button className="mx-auto flex cursor-pointer items-center gap-2 text-sm font-medium text-(--theme-primary) hover:opacity-80">
        <UserPlusIcon className="size-4" />
        {buttonText}
      </button>
    </footer>
  );
}
