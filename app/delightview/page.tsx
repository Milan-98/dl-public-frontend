"use client";

import { BoostRegistrationInvitation } from "@/pages/event";
import { SurfaceDataProvider, useSurfaceData } from "@/providers/postMessageDataProvider";

function DelightViewContent() {
  const { boostRegistrationInvitation } = useSurfaceData();
  return <BoostRegistrationInvitation surfaceData={boostRegistrationInvitation} />;
}

export default function DelightView() {
  return (
    <SurfaceDataProvider>
      <DelightViewContent />
    </SurfaceDataProvider>
  );
}
