"use client";

import { SurfaceRenderer } from "@/registry";
import { SurfaceDataProvider, useSurfaceData } from "@/providers/postMessageDataProvider";

function DelightViewContent() {
  const { surface } = useSurfaceData();
  return <SurfaceRenderer surface={surface} templateMode="preview" />;
}

export default function DelightView() {
  return (
    <SurfaceDataProvider>
      <DelightViewContent />
    </SurfaceDataProvider>
  );
}
