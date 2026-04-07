import type { SurfaceBlock, SurfaceData } from "./types";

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

export function normalizeSurfaceData(input: unknown): SurfaceData {
  const source = isRecord(input) ? input : {};
  const sourceData = isRecord(source.data) ? source.data : {};
  const sourceTheme = isRecord(sourceData.theme) ? sourceData.theme : {};
  const sourceBlocks = Array.isArray(sourceData.blocks) ? sourceData.blocks : [];

  const blocks: SurfaceBlock[] = sourceBlocks
    .filter(isRecord)
    .map((block, index) => {
      const props = isRecord(block.props) ? { ...block.props } : {};

      // Backward compatibility: old payload used inviteeName for hero.
      if (
        block.type === "hero1" &&
        typeof props.headlineText !== "string" &&
        typeof props.inviteeName === "string"
      ) {
        props.headlineText = props.inviteeName;
      }

      return {
        id: typeof block.id === "string" ? block.id : `block-${index}`,
        type: typeof block.type === "string" ? block.type : "unknown",
        enabled: typeof block.enabled === "boolean" ? block.enabled : true,
        order: typeof block.order === "number" ? block.order : index,
        props,
      };
    });

  return {
    data: {
      theme: {
        primary: typeof sourceTheme.primary === "string" ? sourceTheme.primary : "#6941C6",
        secondary: typeof sourceTheme.secondary === "string" ? sourceTheme.secondary : "#414651",
        bodyBlock: typeof sourceTheme.bodyBlock === "string" ? sourceTheme.bodyBlock : "body1",
        titleText:
          typeof sourceTheme.titleText === "string"
            ? sourceTheme.titleText
            : typeof sourceData.headText === "string"
              ? sourceData.headText
              : undefined,
      },
      blocks,
    },
  };
}
