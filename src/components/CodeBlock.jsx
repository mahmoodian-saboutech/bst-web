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
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { writeClipboard } from "@/lib/markdown.js";

hljs.registerLanguage("python", python);

export function CodeBlock({ code, title = "کد" }) {
  const codeRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (codeRef.current) hljs.highlightElement(codeRef.current);
  }, [code, copied]);

  return (
    <div className="relative mt-6 scroll-mt-30">
      <GlassAccordion variant="tiles" className="max-w-full" keepMounted>
        <GlassAccordionItem value="code">
          <GlassAccordionTrigger>{title}</GlassAccordionTrigger>
          <GlassAccordionContent>
            <Card
              size="sm"
              className="code-block mt-3 gap-0 overflow-hidden rounded-[1.1rem] bg-[#1e1e1e] text-[#d4d4d4] ring-white/15"
            >
              <CardHeader className="flex flex-row items-center justify-between gap-3 bg-[#252526] px-3 py-2 text-xs text-[#ccc]">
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
                <Badge variant="outline" className="border-white/20 font-mono text-[#9cdcfe]">
                  Python
                </Badge>
              </CardHeader>
              <Separator className="bg-white/10" />
              <CardContent className="p-0">
                <ScrollArea className="w-full">
                  <pre className="m-0 rounded-none border-0 bg-[#1e1e1e] p-4 font-mono text-[0.84rem] leading-7 shadow-none">
                    <code ref={codeRef} className="language-python hljs bg-transparent p-0">
                      {code}
                    </code>
                  </pre>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              </CardContent>
            </Card>
          </GlassAccordionContent>
        </GlassAccordionItem>
      </GlassAccordion>
    </div>
  );
}
