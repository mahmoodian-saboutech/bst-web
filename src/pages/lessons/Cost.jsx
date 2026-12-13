import { useState } from "react";
import { GlassButton, GlassCard } from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import { FeedbackNote } from "@/components/FeedbackNote.jsx";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { recordTask } from "../../lib/progress.js";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { MathText, Tex } from "../../components/Tex.jsx";

const COST_OPTIONS = [
  { value: "log", label: "O(log n) همیشه" },
  { value: "h", label: "O(h)" },
  { value: "n", label: "O(n) همیشه" },
];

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
        <MathText as="span">{String.raw`$O(h)$، نه همیشه $O(\log n)$`}</MathText>
      </PageTitle>
      <Stmt kind="نتیجه" no={1} name="زمان اجرا" variant="corollary">
        <MathText as="p">
          {String.raw`جست‌وجو، درج، حذف، کمینه و بیشینه همیشه $O(h)$ اند. بهترین ارتفاع $h = \lfloor \lg n \rfloor$ زمان $\Theta(\lg n)$ می‌دهد و بدترین ارتفاع $h = n-1$ زمان $\Theta(n)$. AVL و درخت قرمز-سیاه و B+ ارتفاع را $\Theta(\ln n)$ نگه می‌دارند.`}
        </MathText>
      </Stmt>
      <section className="mt-2">
        <h2 className="text-xl font-bold">ستون BST را پر کن</h2>
        <div className="mt-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead />
                <TableHead className="text-right">آرایهٔ نامرتب</TableHead>
                <TableHead className="text-right">آرایهٔ مرتب</TableHead>
                <TableHead className="text-right">لیست پیوندی</TableHead>
                <TableHead className="text-right">BST</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ["درج", "find + $O(1)$", "$O(n)$", "find + $O(1)$", "?"],
                ["جست‌وجو", "$O(n)$", "$O(\\log n)$", "$O(n)$", "?"],
                ["حذف", "find + $O(1)$", "$O(n)$", "find + $O(1)$", "?"],
              ].map((row) => (
                <TableRow key={row[0]}>
                  <TableCell className="font-medium">{row[0]}</TableCell>
                  {row.slice(1).map((cell) => (
                    <TableCell key={cell + row[0]}>
                      <MathText as="span">{cell}</MathText>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <form className="mt-2 grid items-end gap-3 lg:grid-cols-4" onSubmit={onTable}>
          {[
            ["insert", "درج در BST"],
            ["find", "جست‌وجو در BST"],
            ["delete", "حذف در BST"],
          ].map(([name, legend]) => (
            <GlassSelect
              key={name}
              label={legend}
              placeholder="انتخاب کن"
              className="w-full"
              options={COST_OPTIONS}
              value={tableAnswers[name] || null}
              onValueChange={(value) => setTableAnswers((prev) => ({ ...prev, [name]: value || "" }))}
            />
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
            <div className="lg:col-span-4">
              <FeedbackNote tone={tableTone}>
                <MathText as="span">{tableNote}</MathText>
              </FeedbackNote>
            </div>
          ) : null}
        </form>
      </section>
      <form className="mt-4 mb-4" onSubmit={onCount}>
        <GlassCard tint={0.55} blur={6} className="p-4">
          <h2 className="relative z-10 font-semibold">چند درختِ کاملاً بلند؟</h2>
          <MathText as="p" className="relative z-10 mt-2 text-sm leading-7">
            {String.raw`تعداد درخت‌های دودویی — نه لزوماً BST — با $n$ گره و ارتفاع $n-1$ برابر $2^{n-1}$ است. هر یال این مسیر می‌تواند به چپ یا راست برود. برای $n = 3$ این تعداد چند است؟`}
          </MathText>
          <div className="relative z-10 mt-3 flex flex-wrap items-center gap-2">
            <GlassInput
              className="w-32"
              size="md"
              inputMode="numeric"
              value={count}
              onValueChange={(v) => setCount(String(v ?? ""))}
              clearable={false}
            />
            <GlassButton size="md" material="tinted" className="bg-pine text-white" type="submit">
              بررسی
            </GlassButton>
          </div>
          <div className="relative z-10">
            <FeedbackNote tone={countTone}>
              {countNote ? <MathText as="span">{countNote}</MathText> : null}
            </FeedbackNote>
          </div>
        </GlassCard>
      </form>
    </Shell>
  );
}
