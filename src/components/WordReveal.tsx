/**
 * Splits heading text into words that slide up one after another.
 * Pass plain strings, or `{ accent: "text" }` for highlighted words.
 */
export type WordPart = string | { accent: string };

export function WordReveal({ parts, baseDelay = 0 }: { parts: WordPart[]; baseDelay?: number }) {
  let i = 0;
  return (
    <span style={{ "--base-delay": `${baseDelay}ms` } as React.CSSProperties}>
      {parts.map((part, pi) => {
        const accent = typeof part !== "string";
        const text = accent ? part.accent : part;
        return text
          .split(/\s+/)
          .filter(Boolean)
          .map((w, wi) => (
            <span key={`${pi}-${wi}`}>
              <span className="word">
                <span
                  style={{ "--i": i++ } as React.CSSProperties}
                  className={accent ? "text-accent-gradient" : undefined}
                >
                  {w}
                </span>
              </span>{" "}
            </span>
          ));
      })}
    </span>
  );
}

/** Plain text version of the parts, e.g. for aria-labels. */
export const partsToText = (parts: WordPart[]) =>
  parts.map((p) => (typeof p === "string" ? p : p.accent)).join(" ");
