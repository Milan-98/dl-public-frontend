import { Fragment, type ReactNode } from "react";

/** Private-use chars — wrap preview substitutions so UI can highlight them (e.g. /delightview). */
export const PREVIEW_MARK_START = "\uE000";
export const PREVIEW_MARK_END = "\uE001";

export function stripPreviewMarks(s: string): string {
  return s.replace(/\uE000([^\uE001]*)\uE001/g, "$1");
}

const MARKED_SEGMENT = /\uE000([^\uE001]*)\uE001/g;

/**
 * Renders strings that may contain preview substitution markers as `<mark>` with preview highlight color.
 * Live payloads have no markers — returns the string unchanged.
 */
export function renderPreviewMarkedText(s: string): ReactNode {
  if (!s.includes(PREVIEW_MARK_START)) return s;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  const re = new RegExp(MARKED_SEGMENT.source, "g");
  while ((m = re.exec(s)) !== null) {
    if (m.index > lastIndex) parts.push(s.slice(lastIndex, m.index));
    parts.push(
      <mark key={`pv-${key++}`} className="bg-[#FDFF32]">
        {m[1]}
      </mark>,
    );
    lastIndex = re.lastIndex;
  }
  if (lastIndex < s.length) parts.push(s.slice(lastIndex));
  return parts.length === 1 ? parts[0] : <Fragment>{parts}</Fragment>;
}
