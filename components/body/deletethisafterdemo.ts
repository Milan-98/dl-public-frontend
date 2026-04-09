export const DEMO_NEXT_SCREEN_ID = "boost-registration-invite-screen-2";

export function goToDemoNextScreen(setActiveScreenId: (screenId: string) => void) {
  setActiveScreenId(DEMO_NEXT_SCREEN_ID);
}

export function setActiveScreenInSurface(prevSurface: unknown, screenId: string) {
  if (typeof prevSurface !== "object" || prevSurface === null) return prevSurface;
  const prevData = (prevSurface as { data?: unknown }).data;
  if (typeof prevData !== "object" || prevData === null) return prevSurface;

  return {
    ...(prevSurface as Record<string, unknown>),
    data: {
      ...(prevData as Record<string, unknown>),
      activeScreenId: screenId,
    },
  };
}
