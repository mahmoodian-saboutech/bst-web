import { AlertCircleIcon, CheckCircle2Icon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

/**
 * Inline feedback for lesson checks. Prefer Liquid Glass toast for transient
 * notices; use this when the message should stay beside the exercise.
 */
export function FeedbackNote({ tone = "ok", children, className }) {
  if (!children) return null;
  const ok = tone === "ok";
  return (
    <Alert
      variant={ok ? "default" : "destructive"}
      className={cn(
        "mt-3 text-start",
        ok && "border-pine/25 bg-moss text-pine *:data-[slot=alert-description]:text-pine",
        className,
      )}
    >
      {ok ? <CheckCircle2Icon /> : <AlertCircleIcon />}
      <AlertDescription className="leading-7">{children}</AlertDescription>
    </Alert>
  );
}
