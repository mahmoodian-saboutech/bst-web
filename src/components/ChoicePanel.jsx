import { useEffect, useRef, useState } from "react";
import { GlassButton } from "@/components/liquid-glass";

export function ChoicePanel({ prompt, choices, note, noteTone, disabled, onChoose }) {
  return (
    <div className="relative z-20 mt-4 rounded-[28px] border border-white/50 bg-white/55 p-4 backdrop-blur-sm">
      <p className="text-sm font-semibold leading-7">{prompt}</p>
      <div className="mt-3 flex flex-wrap gap-2">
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
      {note ? (
        <p
          className={`mt-3 rounded-xl px-3 py-2 text-sm leading-7 ${
            noteTone === "ok" ? "bg-moss text-pine" : "bg-orange-50 text-clay"
          }`}
        >
          {note}
        </p>
      ) : null}
    </div>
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
    prompt: frame ? `گام ${index + 1} از ${frames.length}. ${frame.prompt}` : "",
    choices: frame?.choices || [],
  };
}
