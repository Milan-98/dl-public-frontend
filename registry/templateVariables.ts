import { PREVIEW_MARK_END, PREVIEW_MARK_START } from "./previewMarkedText";

const UNSAFE_OBJECT_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const MAX_SUBSTITUTE_DEPTH = 64;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export type TemplateVariableMode = "live" | "preview";

function parseVariableRow(v: unknown): {
  name: string;
  value: string;
  previewValue: string;
  fallbackValue: string;
} | null {
  if (!isRecord(v) || typeof v.name !== "string") return null;
  return {
    name: v.name,
    value: typeof v.value === "string" ? v.value : "",
    previewValue: typeof v.previewValue === "string" ? v.previewValue : "",
    fallbackValue: typeof v.fallbackValue === "string" ? v.fallbackValue : "",
  };
}

function resolveForMode(
  row: { value: string; previewValue: string; fallbackValue: string },
  mode: TemplateVariableMode,
): string {
  if (mode === "preview") {
    const pv = row.previewValue.trim();
    if (pv) return row.previewValue;
    const fb = row.fallbackValue.trim();
    if (fb) return row.fallbackValue;
    return "";
  }
  const trimmed = row.value.trim();
  if (trimmed) return row.value;
  return row.fallbackValue;
}

function deepSubstitute(
  value: unknown,
  substituter: (s: string) => string,
  options: { isRoot: boolean; depth: number },
): unknown {
  if (options.depth > MAX_SUBSTITUTE_DEPTH) return value;
  if (typeof value === "string") return substituter(value);
  if (Array.isArray(value)) {
    return value.map((item) =>
      deepSubstitute(item, substituter, {
        isRoot: false,
        depth: options.depth + 1,
      }),
    );
  }
  if (!isRecord(value)) return value;

  const next: Record<string, unknown> = {};
  for (const [key, child] of Object.entries(value)) {
    if (UNSAFE_OBJECT_KEYS.has(key)) continue;
    if (options.isRoot && key === "variables") {
      next[key] = child;
      continue;
    }
    next[key] = deepSubstitute(child, substituter, {
      isRoot: false,
      depth: options.depth + 1,
    });
  }
  return next;
}

export type ApplySurfaceTemplateVariablesOptions = {
  mode?: TemplateVariableMode;
};

/**
 * Walks the surface payload (except the root `variables` array) and replaces
 * `{{tokenName}}` in every string with values from `surface.variables`.
 * Use `mode: "preview"` (e.g. /delightview) to substitute `previewValue`, not live `value`.
 */
export function applySurfaceTemplateVariables(
  surface: unknown,
  options?: ApplySurfaceTemplateVariablesOptions,
): unknown {
  if (!isRecord(surface)) return surface;
  const mode = options?.mode ?? "live";
  const markPreviewSubstitutions = !(
    mode === "preview" &&
    isRecord(surface.settings) &&
    surface.settings.textHighlightInPreview === false
  );
  const substituter = buildSubstituterWithOptions(surface.variables, mode, {
    markPreviewSubstitutions,
  });
  return deepSubstitute(surface, substituter, { isRoot: true, depth: 0 });
}

function buildSubstituterWithOptions(
  variables: unknown,
  mode: TemplateVariableMode,
  options: { markPreviewSubstitutions: boolean },
): (s: string) => string {
  const list = Array.isArray(variables) ? variables : [];
  const byName = new Map<
    string,
    { value: string; previewValue: string; fallbackValue: string }
  >();
  for (const item of list) {
    const row = parseVariableRow(item);
    if (row) byName.set(row.name, row);
  }

  return (s: string) =>
    s.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (full, name: string) => {
      const row = byName.get(name);
      if (!row) return full;
      const resolved = resolveForMode(row, mode);
      if (mode === "preview" && options.markPreviewSubstitutions) {
        return `${PREVIEW_MARK_START}${resolved}${PREVIEW_MARK_END}`;
      }
      return resolved;
    });
}
