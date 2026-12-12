import { useMemo } from "react";
import katex from "katex";

export function Tex({ tex, display = false, className = "tex" }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        throwOnError: false,
        displayMode: display,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  return (
    <span
      className={className}
      data-tex={tex}
      data-display={display ? "true" : undefined}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Render text that may contain $...$ inline math. */
export function MathText({ children, as: Tag = "span", className }) {
  const parts = useMemo(() => splitMath(String(children ?? "")), [children]);
  return (
    <Tag className={className}>
      {parts.map((part, index) =>
        part.type === "math" ? (
          <Tex key={index} tex={part.value} />
        ) : (
          <span key={index}>{part.value}</span>
        ),
      )}
    </Tag>
  );
}

function splitMath(text) {
  const parts = [];
  for (const chunk of text.split(/(\$[^$\n]+\$)/g)) {
    if (!chunk) continue;
    const match = chunk.match(/^\$([^$]+)\$$/);
    if (match) parts.push({ type: "math", value: match[1] });
    else parts.push({ type: "text", value: chunk });
  }
  return parts;
}
