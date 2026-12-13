import { useMemo, useState } from "react";
import { GlassButton, GlassCard } from "@/components/liquid-glass";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { toast } from "@/components/liquid-glass/glass-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { enumerateHeights, sampleHeights } from "../../lib/average-math.js";
import { recordTask } from "../../lib/progress.js";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { MathText, Tex } from "../../components/Tex.jsx";

export default function Average() {
  const rows = useMemo(() => Array.from({ length: 6 }, (_, i) => enumerateHeights(i + 1)), []);
  const [keys, setKeys] = useState(32);
  const [trials, setTrials] = useState(400);
  const [sample, setSample] = useState(() => sampleHeights(32, 400));
  const [note, setNote] = useState("");

  function redraw() {
    const result = sampleHeights(keys, trials);
    setSample(result);
    const text = `میانگین این ${result.trials} درخت حدود ${result.mean.toFixed(2)} است. $\\lfloor \\lg ${keys} \\rfloor = ${result.floorLog}$ و بدترین حالت $${keys - 1}$ است. جرم نمودار نزدیک لگاریتم جمع شده، نه نزدیک $n$.`;
    setNote(text);
    toast.success(`میانگین ≈ ${result.mean.toFixed(2)}`);
    recordTask("average", "sample", { passed: true, mistakes: 0 });
  }

  const heights = Object.keys(sample.histogram)
    .map(Number)
    .sort((a, b) => a - b);
  const max = Math.max(...Object.values(sample.histogram));

  return (
    <Shell title="اگر ترتیب ورود تصادفی باشد" wide>
      <PageTitle stageId="average">اگر ترتیب ورود تصادفی باشد</PageTitle>
      <Stmt kind="تذکر" no={3} name="جایگشت، نه شکل" variant="remark">
        <MathText as="p">
          صفحهٔ قبل نشان داد دادهٔ مرتب درخت را به یک زنجیره تبدیل می‌کند. اگر کلیدهای یکتا را با یک جایگشت
          تصادفی درج کنیم، هر یک از $n!$ ترتیب هم‌احتمال است. چند جایگشت به یک شکل می‌رسند، پس تعداد درخت‌های
          متمایز خیلی کمتر از $n!$ است و برای کلیدهای $1$ تا $n$ همان عدد کاتالان است. میانگین را روی جایگشت‌ها
          می‌گیریم، نه روی شکل‌ها، چون مدل تصادفی درس همین است.
        </MathText>
      </Stmt>
      <GlassCard tint={0.55} blur={6} className="mt-4 p-4">
        <h2 className="relative z-10 text-xl font-bold">نمونهٔ تصادفی بساز</h2>
        <MathText as="p" className="relative z-10 mt-2 text-sm leading-7">
          بدترین ارتفاع نزدیک $n-1$ است و کوتاه‌ترین نزدیک $\\lfloor \\lg n \\rfloor$. با لغزنده‌ها اندازه و
          تعداد نمونه را تنظیم کن و ببین جرم نمودار کجا جمع می‌شود.
        </MathText>
        <div className="relative z-10 mt-4 grid gap-4 sm:grid-cols-2">
          <RangeSlider
            label="تعداد کلید (n)"
            value={keys}
            onChange={setKeys}
            min={8}
            max={48}
            step={1}
            size="md"
            color="#0f766e"
          />
          <RangeSlider
            label="تعداد نمونه"
            value={trials}
            onChange={setTrials}
            min={50}
            max={800}
            step={50}
            size="md"
            color="#0f766e"
          />
        </div>
        <GlassButton type="button" size="md" material="tinted" className="relative z-10 mt-3 bg-pine text-white" onClick={redraw}>
          نمونه را بساز
        </GlassButton>
        <div className="relative z-10 mt-4 grid gap-1">
          {heights.map((height) => {
            const count = sample.histogram[height];
            return (
              <div key={height} className="grid grid-cols-[2rem_1fr_2.5rem] items-center gap-2 text-xs">
                <span>{height}</span>
                <span className="h-3 rounded bg-pine" style={{ width: `${Math.max(6, (count / max) * 100)}%` }} />
                <span>{count}</span>
              </div>
            );
          })}
        </div>
        {note ? (
          <MathText as="p" className="relative z-10 mt-3 text-sm leading-7">
            {note}
          </MathText>
        ) : (
          <MathText as="p" className="relative z-10 mt-3 text-sm leading-7">
            {`میانگین این ${sample.trials} درخت حدود ${sample.mean.toFixed(2)} است. $\\lfloor \\lg 32 \\rfloor = ${sample.floorLog}$ و بدترین حالت $31$ است. جرم نمودار نزدیک لگاریتم جمع شده، نه نزدیک $n$.`}
          </MathText>
        )}
      </GlassCard>
      <section className="mt-4">
        <h2 className="text-xl font-bold">همهٔ حالت‌ها برای n کوچک</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7">
          جدول از همان اول پر است. <Tex tex={String.raw`\mathbb{E}[H]`} /> را با <Tex tex="n-1" /> مقایسه کن؛ باید
          خیلی کوچک‌تر باشد. ستون آخر کران <Tex tex={String.raw`\frac{1}{4}\binom{n+3}{3}`} /> است و{" "}
          <Tex tex={String.raw`\mathbb{E}[2^{H}]`} /> باید از آن نگذرد.
        </p>
        <div className="mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">
                  <Tex tex="n" />
                </TableHead>
                <TableHead className="text-right">
                  <Tex tex="n!" />
                </TableHead>
                <TableHead className="text-right">
                  <Tex tex={String.raw`\mathbb{E}[H]`} />
                </TableHead>
                <TableHead className="text-right">
                  <Tex tex={String.raw`\mathbb{E}[2^{H}]`} />
                </TableHead>
                <TableHead className="text-right">کران</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, index) => (
                <TableRow key={index + 1}>
                  <TableCell className="ltr">{index + 1}</TableCell>
                  <TableCell className="ltr">{row.count}</TableCell>
                  <TableCell className="ltr">{row.meanHeight.toFixed(3)}</TableCell>
                  <TableCell className="ltr">{row.meanExp.toFixed(3)}</TableCell>
                  <TableCell className="ltr">{row.bound.toFixed(3)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </Shell>
  );
}
