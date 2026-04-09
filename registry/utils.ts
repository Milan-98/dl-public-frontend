import type { SurfaceBlock, SurfaceData, SurfaceScreen, SurfaceTheme } from "./types";

const DEFAULT_THEME: SurfaceTheme = {
  primary: "#6941C6",
  secondary: "#414651",
  bodyBlock: "body1",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function getRenderableBlocks(blocks: SurfaceBlock[]) {
  return blocks
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => block.enabled !== false)
    .sort((a, b) => {
      const aOrder = a.block.order ?? a.index;
      const bOrder = b.block.order ?? b.index;
      if (aOrder !== bOrder) return aOrder - bOrder;
      return a.index - b.index;
    })
    .map(({ block }) => block);
}

function normalizeTheme(input: unknown): SurfaceTheme {
  const sourceTheme = isRecord(input) ? input : {};
  return {
    primary: typeof sourceTheme.primary === "string" ? sourceTheme.primary : DEFAULT_THEME.primary,
    secondary:
      typeof sourceTheme.secondary === "string" ? sourceTheme.secondary : DEFAULT_THEME.secondary,
    bodyBlock: typeof sourceTheme.bodyBlock === "string" ? sourceTheme.bodyBlock : DEFAULT_THEME.bodyBlock,
    titleText: typeof sourceTheme.titleText === "string" ? sourceTheme.titleText : undefined,
  };
}

function normalizeThemeOverride(input: unknown): Partial<SurfaceTheme> {
  const sourceTheme = isRecord(input) ? input : {};
  return {
    ...(typeof sourceTheme.primary === "string" ? { primary: sourceTheme.primary } : {}),
    ...(typeof sourceTheme.secondary === "string" ? { secondary: sourceTheme.secondary } : {}),
    ...(typeof sourceTheme.bodyBlock === "string" ? { bodyBlock: sourceTheme.bodyBlock } : {}),
    ...(typeof sourceTheme.titleText === "string" ? { titleText: sourceTheme.titleText } : {}),
  };
}

function normalizeBlocks(input: unknown): SurfaceBlock[] {
  const sourceBlocks = Array.isArray(input) ? input : [];
  const usedIds = new Map<string, number>();

  return sourceBlocks.filter(isRecord).map((block, index) => {
    const baseId = typeof block.id === "string" ? block.id : `block-${index}`;
    const seenCount = usedIds.get(baseId) ?? 0;
    usedIds.set(baseId, seenCount + 1);
    const id = seenCount === 0 ? baseId : `${baseId}-${seenCount + 1}`;

    return {
      id,
      type: typeof block.type === "string" ? block.type : "unknown",
      enabled: typeof block.enabled === "boolean" ? block.enabled : true,
      order: typeof block.order === "number" ? block.order : index,
      props: isRecord(block.props) ? { ...block.props } : {},
    };
  });
}

export function getRenderableScreens(screens: SurfaceScreen[]) {
  return screens
    .filter((screen) => screen.enabled !== false)
    .sort((a, b) => {
      const aOrder = a.order ?? Number.MAX_SAFE_INTEGER;
      const bOrder = b.order ?? Number.MAX_SAFE_INTEGER;
      if (aOrder !== bOrder) return aOrder - bOrder;
      return a.id.localeCompare(b.id);
    });
}

export function resolveActiveScreen(screens: SurfaceScreen[], activeScreenId?: string) {
  const enabledSortedScreens = getRenderableScreens(screens);

  if (enabledSortedScreens.length === 0) return null;
  if (activeScreenId) {
    const matchedScreen = enabledSortedScreens.find((screen) => screen.id === activeScreenId);
    if (matchedScreen) return matchedScreen;
  }

  return enabledSortedScreens[0];
}

export function normalizeSurfaceData(input: unknown): SurfaceData {
  const source = isRecord(input) ? input : {};
  const sourceData = isRecord(source.data) ? source.data : {};
  const sourceScreens = Array.isArray(sourceData.screens) ? sourceData.screens : [];
  const fallbackTheme = normalizeTheme(sourceData.theme);

  const screens: SurfaceScreen[] = sourceScreens.filter(isRecord).map((screen, index) => {
    return {
      id: typeof screen.id === "string" ? screen.id : `screen-${index + 1}`,
      enabled: typeof screen.enabled === "boolean" ? screen.enabled : true,
      order: typeof screen.order === "number" ? screen.order : index,
      theme: {
        ...fallbackTheme,
        ...normalizeThemeOverride(screen.theme),
      },
      blocks: normalizeBlocks(screen.blocks),
    };
  });

  const activeScreenId =
    typeof sourceData.activeScreenId === "string" ? sourceData.activeScreenId : undefined;
  const resolvedScreen = resolveActiveScreen(screens, activeScreenId);

  return {
    data: {
      activeScreenId: resolvedScreen?.id,
      screens,
    },
  };
}
