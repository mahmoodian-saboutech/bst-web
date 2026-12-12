import { useEffect, useRef, useState } from "react";
import hljs from "highlight.js/lib/core";
import python from "highlight.js/lib/languages/python";
import { GlassButton } from "@/components/liquid-glass";
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import { writeClipboard } from "@/lib/markdown.js";

hljs.registerLanguage("python", python);

export function CodeBlock({ code, title = "کد" }) {
  const codeRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (codeRef.current) hljs.highlightElement(codeRef.current);
  }, [code, copied]);

  return (
    <div className="relative mt-6">
      <GlassAccordion variant="tiles" className="max-w-full" keepMounted>
        <GlassAccordionItem value="code">
          <GlassAccordionTrigger>{title}</GlassAccordionTrigger>
          <GlassAccordionContent>
            <div className="code-block">
              <div className="code-toolbar">
                <GlassButton
                  type="button"
                  size="sm"
                  material="tinted"
                  className="bg-neutral-800 text-white"
                  onClick={async () => {
                    const ok = await writeClipboard(code.replace(/\n$/, ""));
                    setCopied(ok);
                    window.setTimeout(() => setCopied(false), 1400);
                  }}
                >
                  {copied ? "کپی شد" : "کپی"}
                </GlassButton>
                <span className="code-lang">Python</span>
              </div>
              <pre>
                <code ref={codeRef} className="language-python">
                  {code}
                </code>
              </pre>
            </div>
          </GlassAccordionContent>
        </GlassAccordionItem>
      </GlassAccordion>
    </div>
  );
}
