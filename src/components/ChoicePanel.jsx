import { useEffect, useRef, useState } from "react";
import { GlassButton, GlassCard } from "@/components/liquid-glass";
import { toast } from "@/components/liquid-glass/glass-toast";
import { FeedbackNote } from "@/components/FeedbackNote.jsx";
import { persianDigits } from "@/lib/progress.js";

/** Full-width choice rows: GlassButton defaults to nowrap + shrink-0 + fixed height. */
export const CHOICE_BUTTON_CLASS =
  "h-auto! min-h-12 min-w-0 w-full shrink! justify-start whitespace-normal! rounded-3xl! px-5 py-3 text-start leading-7";

export function ChoicePanel({ prompt, choices, note, noteTone, disabled, onChoose }) {
  const lastNote = useRef("");

  useEffect(() => {
    if (!note || note === lastNote.current) return;
    lastNote.current = note;
    if (noteTone === "ok") toast.success(note);
    else toast(note);
  }, [note, noteTone]);

  return (
    <GlassCard tint={0.55} blur={6} className="relative z-20 mt-4 p-4">
      <p className="relative z-10 text-sm font-semibold leading-7">{prompt}</p>
      <div className="relative z-10 mt-3 flex flex-wrap gap-2">
        {choices?.map((choice) => (
          <GlassButton
            key={choice.id}
            type="button"
            size="md"
            tint={0.45}
            disabled={disabled}
            onClick={() => onChoose?.(choice.id)}
          >
            {choice.label}
          </GlassButton>
        ))}
      </div>
      <div className="relative z-10">
        <FeedbackNote tone={noteTone}>{note}</FeedbackNote>
      </div>
    </GlassCard>
  );
}

/**
 * Plays a sequence of frame objects:
 * { prompt, choices, expect, ok, wrong, show? }
 * show() may update external tree state.
 */
export function usePlayFrames(frames, { autoStart = true, onDone } = {}) {
  const [index, setIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [note, setNote] = useState("");
  const [noteTone, setNoteTone] = useState("ok");
  const [locked, setLocked] = useState(false);
  const [done, setDone] = useState(false);
  const [active, setActive] = useState(autoStart);
  const onDoneRef = useRef(onDone);
  const mistakesRef = useRef(0);
  onDoneRef.current = onDone;

  const frame = active && !done ? frames?.[index] : null;

  useEffect(() => {
    if (frame?.show) frame.show();
  }, [frame, index, active]);

  useEffect(() => {
    setIndex(0);
    setMistakes(0);
    mistakesRef.current = 0;
    setNote("");
    setLocked(false);
    setDone(false);
    setActive(Boolean(autoStart && frames?.length));
  }, [frames, autoStart]);

  function choose(answer) {
    if (!frame || locked || done) return;
    if (answer === frame.expect) {
      setNote(frame.ok);
      setNoteTone("ok");
      setLocked(true);
      window.setTimeout(() => {
        const next = index + 1;
        if (next >= frames.length) {
          setDone(true);
          setActive(false);
          onDoneRef.current?.(mistakesRef.current);
        } else {
          setIndex(next);
          setNote("");
          setLocked(false);
        }
      }, 450);
      return;
    }
    mistakesRef.current += 1;
    setMistakes(mistakesRef.current);
    setNote(frame.wrong?.[answer] || frame.wrong?.default || "نادرست.");
    setNoteTone("bad");
  }

  function restart() {
    setIndex(0);
    setMistakes(0);
    mistakesRef.current = 0;
    setNote("");
    setLocked(false);
    setDone(false);
    setActive(true);
  }

  return {
    frame,
    index,
    mistakes,
    note,
    noteTone,
    locked,
    done,
    active,
    choose,
    restart,
    prompt: frame
      ? `گام ${persianDigits(index + 1)} از ${persianDigits(frames.length)}. ${frame.prompt}`
      : "",
    choices: frame?.choices || [],
  };
}
