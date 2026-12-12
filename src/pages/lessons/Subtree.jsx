import { DefinitionChallenges } from "../../components/DefinitionChallenge.jsx";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { Tex } from "../../components/Tex.jsx";

export default function Subtree() {
  return (
    <Shell title="فرزند مستقیم کافی نیست">
      <PageTitle stageId="subtree">فرزند مستقیم کافی نیست</PageTitle>
      <p className="mt-3 leading-7">نامساوی برای همهٔ زیردرخت است، از جمله نوه‌ها. این درخت را قضاوت کن. اگر نامعتبر است، گرهٔ متخلف مشخص می‌شود.</p>
      <DefinitionChallenges ids={["grandchild"]} />
      <Stmt kind="تذکر" no={1} variant="remark">
        <p>
          فرزند مستقیم می‌تواند نسبت به پدر درست بنشیند و با این حال یک نوه قاعده را نسبت به یک جد بشکند. اگر مسیر از جد تا نوه با یال چپ جدا شود، نوه باید کوچک‌تر باشد؛ اگر با یال راست جدا شود، باید بزرگ‌تر باشد.
        </p>
        <p>
          <Tex tex={String.raw`u \in L(v) \Rightarrow \mathrm{key}(u) < \mathrm{key}(v) \qquad w \in R(v) \Rightarrow \mathrm{key}(w) > \mathrm{key}(v)`} display className="tex" />
        </p>
      </Stmt>
    </Shell>
  );
}
