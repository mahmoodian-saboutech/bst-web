import { useEffect, useRef, useState } from "react";
import hljs from "highlight.js/lib/core";
import python from "highlight.js/lib/languages/python";
import { CheckIcon, CopyIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
      <Accordion keepMounted className="w-full max-w-full">
        <AccordionItem value="code" className="border-b-0">
          <AccordionTrigger className="px-1 text-start text-base font-semibold hover:no-underline">
            {title}
          </AccordionTrigger>
          <AccordionContent className="pb-0">
            <Card
              size="sm"
              className="code-block mt-1 gap-0 overflow-hidden rounded-xl bg-[#1e1e1e] py-0 text-[#d4d4d4] ring-white/15"
            >
              <CardHeader className="flex flex-row items-center justify-between gap-3 rounded-none bg-[#252526] px-3 py-2 text-xs text-[#ccc]">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="bg-neutral-700 text-white hover:bg-neutral-600"
                  onClick={async () => {
                    const ok = await writeClipboard(code.replace(/\n$/, ""));
                    setCopied(ok);
                    window.setTimeout(() => setCopied(false), 1400);
                  }}
                >
                  {copied ? (
                    <CheckIcon data-icon="inline-start" />
                  ) : (
                    <CopyIcon data-icon="inline-start" />
                  )}
                  {copied ? "کپی شد" : "کپی"}
                </Button>
                <Badge
                  variant="outline"
                  className="border-white/20 font-mono text-[#9cdcfe]"
                >
                  Python
                </Badge>
              </CardHeader>
              <Separator className="bg-white/10" />
              <CardContent className="p-0">
                <ScrollArea className="w-full">
                  <pre className="m-0 rounded-none border-0 bg-[#1e1e1e] p-4 font-mono text-[0.84rem] leading-7 shadow-none">
                    <code
                      ref={codeRef}
                      className="language-python hljs bg-transparent p-0"
                    >
                      {code}
                    </code>
                  </pre>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
