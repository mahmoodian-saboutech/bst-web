import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { persianDigits } from "@/lib/progress.js";
import { cn } from "@/lib/utils";

const VARIANT = {
  theorem: "border-s-primary bg-primary/5 text-primary",
  lemma: "border-s-violet-600 bg-violet-500/8 text-violet-700",
  proposition: "border-s-teal-700 bg-teal-500/8 text-teal-800",
  corollary: "border-s-amber-700 bg-amber-500/10 text-amber-800",
  definition: "border-s-yellow-700 bg-yellow-500/10 text-yellow-900",
  example: "border-s-lime-700 border-s-dashed bg-transparent text-lime-800",
  remark: "border-s-transparent bg-transparent text-muted-foreground italic",
  proof: "border-s-transparent bg-transparent text-foreground",
};

/**
 * Academic statement callout (theorem / lemma / …).
 * Content chrome — not Liquid Glass; interactive actions stay on glass.
 */
export function Stmt({ kind, no, name, variant = "theorem", children, className }) {
  const look = VARIANT[variant] || VARIANT.theorem;
  const quiet = variant === "remark" || variant === "proof";

  return (
    <aside
      className={cn(
        "mt-4 rounded-lg border border-transparent border-s-[0.28rem] px-4 py-3 leading-8 text-foreground",
        look,
        quiet && "px-0",
        className,
      )}
    >
      <p className={cn("m-0 flex flex-wrap items-baseline gap-2 font-bold", quiet && "italic font-semibold")}>
        <Badge variant={quiet ? "outline" : "secondary"} className="font-semibold">
          {kind}
          {no != null ? ` ${persianDigits(no)}` : ""}
        </Badge>
        {name ? <span className="font-semibold opacity-90">({name})</span> : null}
      </p>
      {!quiet ? <Separator className="my-2 opacity-40" /> : null}
      <div className={cn("mt-2 text-foreground [&_:first-child]:mt-0", quiet && "mt-1")}>{children}</div>
    </aside>
  );
}
