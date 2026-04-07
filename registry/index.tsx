import type { SurfaceData } from "./types";
import { renderWithinBody } from "./body";
import { resolveBlockComponent } from "./component";
import { getRenderableBlocks, normalizeSurfaceData } from "./utils";

export { renderWithinBody } from "./body";
export { resolveBlockComponent } from "./component";
export { getRenderableBlocks } from "./utils";
export type { SurfaceData, SurfaceBlock, SurfaceTheme } from "./types";

export function SurfaceRenderer({ surface }: { surface: unknown }) {
  const normalizedSurface: SurfaceData = normalizeSurfaceData(surface);
  const { theme, blocks } = normalizedSurface.data;
  const enabledBlocks = getRenderableBlocks(blocks);

  return renderWithinBody({
    bodyBlock: theme.bodyBlock,
    primary: theme.primary,
    secondary: theme.secondary,
    titleText: theme.titleText,
    children: enabledBlocks.map((block) => {
      const Component = resolveBlockComponent(block.type);
      if (!Component) return null;
      return <Component key={block.id} {...(block.props ?? {})} />;
    }),
  });
}
