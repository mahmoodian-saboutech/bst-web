import { useState } from "react";
import { GlassButton } from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { recordTask } from "../../lib/progress.js";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { MathText, Tex } from "../../components/Tex.jsx";

export default function Cost() {
  const [tableNote, setTableNote] = useState("");
  const [tableTone, setTableTone] = useState("ok");
  const [tableAnswers, setTableAnswers] = useState({ insert: "", find: "", delete: "" });
  const [count, setCount] = useState("");
  const [countNote, setCountNote] = useState("");
  const [countTone, setCountTone] = useState("ok");

  function onTable(event) {
    event.preventDefault();
    const answers = ["insert", "find", "delete"].map((name) => tableAnswers[name]);
    if (answers.some((value) => !value)) return;
    const passed = answers.every((value) => value === "h");
    setTableTone(passed ? "ok" : "bad");
    setTableNote(
      passed
        ? "درست است. هر سه عمل در BST از مرتبهٔ ارتفاع‌اند، نه لزوماً لگاریتم."
        : "ستون BST برای درج، جست‌وجو و حذف $O(h)$ است. $O(\\log n)$ فقط وقتی درست است که خود ارتفاع لگاریتمی باشد.",
    );
    recordTask("height", "table", { passed, mistakes: passed ? 0 : 1 });
  }

  function onCount(event) {
    event.preventDefault();
    const value = count.trim().replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit));
    const passed = value === "4";
    setCountTone(passed ? "ok" : "bad");
    setCountNote(
      passed
        ? "درست است: برای $n = 3$، دو یال داریم و هر کدام چپ یا راست است؛ $4 = 2^{3-1}$."
        : "برای $n = 3$ درخت باید یک مسیر سه‌گرهی باشد. یال اول دو حالت و یال دوم هم دو حالت دارد.",
    );
    recordTask("height", "count-n3", { passed, mistakes: passed ? 0 : 1 });
  }

  return (
    <Shell title="O(h)، نه همیشه O(log n)" wide>
      <PageTitle stageId="cost">
        <MathText as="span">$O(h)$، نه همیشه $O(\\log n)$</MathText>
      </PageTitle>
      <Stmt kind="نتیجه" no={1} name="زمان اجرا" variant="corollary">
        <MathText as="p">
          جست‌وجو، درج، حذف، کمینه و بیشینه همیشه $O(h)$ اند. بهترین ارتفاع $h = \\lfloor \\lg n \\rfloor$ زمان
          $\\Theta(\\lg n)$ می‌دهد و بدترین ارتفاع $h = n-1$ زمان $\\Theta(n)$. AVL و درخت قرمز-سیاه و B+ ارتفاع را
          $\\Theta(\\ln n)$ نگه می‌دارند.
        </MathText>
      </Stmt>
      <section className="mt-2">
        <h2 className="text-xl font-bold">ستون BST را پر کن</h2>
        <div className="mt-2 overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-line text-right">
                <th className="px-3 py-2" />
                <th className="px-3 py-2">آرایهٔ نامرتب</th>
                <th className="px-3 py-2">آرایهٔ مرتب</th>
                <th className="px-3 py-2">لیست پیوندی</th>
                <th className="px-3 py-2">BST</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["درج", "find + $O(1)$", "$O(n)$", "find + $O(1)$", "?"],
                ["جست‌وجو", "$O(n)$", "$O(\\log n)$", "$O(n)$", "?"],
                ["حذف", "find + $O(1)$", "$O(n)$", "find + $O(1)$", "?"],
              ].map((row) => (
                <tr key={row[0]} className="border-b border-line">
                  <th className="px-3 py-2">{row[0]}</th>
                  {row.slice(1).map((cell) => (
                    <td key={cell + row[0]} className="px-3 py-2">
                      <MathText as="span">{cell}</MathText>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <form className="mt-2 grid items-start gap-3 lg:grid-cols-4" onSubmit={onTable}>
          {[
            ["insert", "درج در BST"],
            ["find", "جست‌وجو در BST"],
            ["delete", "حذف در BST"],
          ].map(([name, legend]) => (
            <fieldset key={name} className="text-sm">
              <legend className="font-semibold">{legend}</legend>
              <div className="mt-2 flex flex-col gap-2">
                {[
                  ["log", "$O(\\log n)$ همیشه"],
                  ["h", "$O(h)$"],
                  ["n", "$O(n)$ همیشه"],
                ].map(([value, label]) => (
                  <GlassButton
                    key={value}
                    type="button"
                    size="sm"
                    tint={tableAnswers[name] === value ? 0.25 : 0.45}
                    material={tableAnswers[name] === value ? "tinted" : "clear"}
                    className={
                      tableAnswers[name] === value
                        ? "w-full justify-start bg-moss text-pine"
                        : "w-full justify-start"
                    }
                    onClick={() => setTableAnswers((prev) => ({ ...prev, [name]: value }))}
                  >
                    <MathText as="span">{label}</MathText>
                  </GlassButton>
                ))}
              </div>
            </fieldset>
          ))}
          <GlassButton
            size="md"
            material="tinted"
            className="bg-pine text-white"
            type="submit"
            disabled={!tableAnswers.insert || !tableAnswers.find || !tableAnswers.delete}
          >
            ثبت ستون BST
          </GlassButton>
          {tableNote ? (
            <MathText
              as="p"
              className={`text-sm leading-7 lg:col-span-4 ${tableTone === "ok" ? "text-pine" : "text-clay"}`}
            >
              {tableNote}
            </MathText>
          ) : null}
        </form>
      </section>
      <form className="mt-4 mb-4 rounded-[28px] border border-white/50 bg-white/55 p-4 backdrop-blur-sm" onSubmit={onCount}>
        <h2 className="font-semibold">چند درختِ کاملاً بلند؟</h2>
        <MathText as="p" className="mt-2 text-sm leading-7">
          {String.raw`تعداد درخت‌های دودویی — نه لزوماً BST — با $n$ گره و ارتفاع $n-1$ برابر $2^{n-1}$ است. هر یال این مسیر می‌تواند به چپ یا راست برود. برای $n = 3$ این تعداد چند است؟`}
        </MathText>
        <GlassInput
          className="mt-3 w-32"
          size="md"
          inputMode="numeric"
          value={count}
          onValueChange={(v) => setCount(String(v ?? ""))}
          clearable={false}
        />
        <GlassButton size="md" material="tinted" className="mr-2 bg-pine text-white" type="submit">
          بررسی
        </GlassButton>
        {countNote ? (
          <MathText as="p" className={`mt-3 text-sm leading-7 ${countTone === "ok" ? "text-pine" : "text-clay"}`}>
            {countNote}
          </MathText>
        ) : null}
      </form>
    </Shell>
  );
}
