import { DefinitionChallenges } from "../../components/DefinitionChallenge.jsx";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { Tex } from "../../components/Tex.jsx";

export default function Definition() {
  return (
    <Shell title="قاعده، برای هر گره">
      <PageTitle stageId="rule">قاعده، برای هر گره</PageTitle>
      <p className="mt-3 leading-7">برای هر گره، همهٔ کلیدهای چپ کوچک‌تر و همهٔ کلیدهای راست بزرگ‌ترند. این درخت را قضاوت کن.</p>
      <DefinitionChallenges ids={["valid-balanced"]} />
      <Stmt kind="تعریف" no={1} name="درخت جست‌وجوی دودویی" variant="definition">
        <p>
          درخت جست‌وجوی دودویی درختی ریشه‌دار است و هر گره حداکثر دو فرزند دارد. برای هر گره، همهٔ کلیدهای زیردرخت چپ کوچک‌تر و همهٔ کلیدهای زیردرخت راست بزرگ‌ترند. نامساوی اکید است و برای هر گرهٔ درخت برقرار است، نه فقط برای ریشه. چپ و راست خودشان درخت جست‌وجو هستند.
        </p>
        <p>
          <Tex tex={String.raw`\forall u \in L(v):\ \mathrm{key}(u) < \mathrm{key}(v) \qquad \forall w \in R(v):\ \mathrm{key}(w) > \mathrm{key}(v)`} display className="tex" />
        </p>
        <p>
          <Tex tex={String.raw`\begin{array}{ccc} & x & \\ < x & & > x \end{array}`} display className="tex" />
        </p>
      </Stmt>
    </Shell>
  );
}
