import { useEffect, useRef, useState } from "react";
import hljs from "highlight.js/lib/core";
import python from "highlight.js/lib/languages/python";
import { writeClipboard } from "../lib/markdown.js";

hljs.registerLanguage("python", python);

export function CodeBlock({ code, title = "کد" }) {
  const codeRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (codeRef.current) hljs.highlightElement(codeRef.current);
  }, [code]);

  return (
    <details className="mt-6 rounded-2xl border border-line bg-white p-4">
      <summary className="cursor-pointer font-semibold">{title}</summary>
      <div className="code-block mt-3">
        <div className="code-toolbar">
          <button
            type="button"
            className="code-copy"
            onClick={async () => {
              const ok = await writeClipboard(code.replace(/\n$/, ""));
              setCopied(ok);
              window.setTimeout(() => setCopied(false), 1400);
            }}
          >
            {copied ? "کپی شد" : "کپی"}
          </button>
          <span className="code-lang">Python</span>
        </div>
        <pre>
          <code ref={codeRef} className="language-python">
            {code}
          </code>
        </pre>
      </div>
    </details>
  );
}
