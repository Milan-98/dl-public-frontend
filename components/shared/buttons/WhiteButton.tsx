export function WhiteButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="cursor-pointer rounded-lg border border-[#D5D7DA] bg-white px-4 py-2 text-sm font-medium text-[#414651] shadow hover:bg-gray-50">
      {children}
    </button>
  );
}
