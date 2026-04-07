import {
  Divider,
  InvitationBlockRenderer,
} from "@/components/boost-registration";
import { Fragment, type CSSProperties } from "react";
import type { GetBoostRegistrationInvitation } from ".";

export function BoostRegistrationInvitation({
  surfaceData,
}: {
  surfaceData: GetBoostRegistrationInvitation;
}) {
  const data = surfaceData.data;
  const { primary, secondary } = data.theme;
  const enabledBlocks = data.blocks
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => block.enabled !== false)
    .sort((a, b) => {
      const aOrder = a.block.order ?? a.index;
      const bOrder = b.block.order ?? b.index;
      if (aOrder !== bOrder) return aOrder - bOrder;
      return a.index - b.index;
    })
    .map(({ block }) => block);

  return (
    <div
      style={
        {
          background: primary,
          "--theme-primary": primary,
          "--theme-primary-soft": "color-mix(in srgb, var(--theme-primary) 20%, white)",
          "--theme-secondary": secondary,
        } as CSSProperties
      }
    >
      {/* Invitation Header */}
      <div className="text-center text-base text-(--theme-secondary)">{data.headText}</div>
      {/* Main Section */}
      <div className="mx-auto min-h-screen w-[90%] max-w-[634px] rounded-xl border border-[#E9EAEB] bg-white p-5 shadow-sm sm:p-12">
        {enabledBlocks.map((block, index) => (
          <Fragment key={block.id}>
            <InvitationBlockRenderer block={block} />
            {index < enabledBlocks.length - 1 && <Divider />}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
