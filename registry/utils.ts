import type { SurfaceBlock } from "./types";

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
