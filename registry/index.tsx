import type { SurfaceData } from "./types";
import { renderWithinBody } from "./body";
import { resolveBlockComponent } from "./component";
import {
  applySurfaceTemplateVariables,
  type TemplateVariableMode,
} from "./templateVariables";
import {
  getRenderableBlocks,
  getRenderableScreens,
  normalizeSurfaceData,
  resolveActiveScreen,
} from "./utils";

export { renderWithinBody } from "./body";
export { resolveBlockComponent } from "./component";
export {
  applySurfaceTemplateVariables,
  type ApplySurfaceTemplateVariablesOptions,
  type TemplateVariableMode,
} from "./templateVariables";
export {
  PREVIEW_MARK_END,
  PREVIEW_MARK_START,
  renderPreviewMarkedText,
  stripPreviewMarks,
} from "./previewMarkedText";
export { getRenderableBlocks, getRenderableScreens, resolveActiveScreen } from "./utils";
export type { SurfaceData, SurfaceBlock, SurfaceTheme, SurfaceScreen } from "./types";

export function SurfaceRenderer({
  surface,
  templateMode = "live",
}: {
  surface: unknown;
  /** `"preview"` uses `previewValue` from `variables` (e.g. /delightview). */
  templateMode?: TemplateVariableMode;
}) {
  const normalizedSurface: SurfaceData = normalizeSurfaceData(
    applySurfaceTemplateVariables(surface, { mode: templateMode }),
  );
  const { screens, activeScreenId } = normalizedSurface.data;
  const renderableScreens = getRenderableScreens(screens);
  const activeScreen = resolveActiveScreen(renderableScreens, activeScreenId);
  if (!activeScreen) return null;

  return renderWithinBody({
    bodyBlock: activeScreen.theme.bodyBlock,
    primary: activeScreen.theme.primary,
    secondary: activeScreen.theme.secondary,
    titleText: activeScreen.theme.titleText,
    children: renderableScreens.map((screen) => {
      const isActive = screen.id === activeScreen.id;
      const enabledBlocks = getRenderableBlocks(screen.blocks);

      return (
        <section key={screen.id} hidden={!isActive} aria-hidden={!isActive}>
          {enabledBlocks.map((block) => {
            const Component = resolveBlockComponent(block.type);
            if (!Component) return null;
            return <Component key={`${screen.id}:${block.id}`} {...(block.props ?? {})} />;
          })}
        </section>
      );
    }),
  });
}
