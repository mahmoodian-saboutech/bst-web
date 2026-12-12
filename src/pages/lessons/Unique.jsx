import { DefinitionChallenges } from "../../components/DefinitionChallenge.jsx";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { Tex } from "../../components/Tex.jsx";

export default function Unique() {
  return (
    <Shell title="کلید تکراری">
      <PageTitle stageId="unique">کلید تکراری</PageTitle>
      <p className="mt-3 leading-7">در این درس کلید تکراری ذخیره نمی‌شود، چون نامساوی اکید است. این درخت را قضاوت کن.</p>
      <DefinitionChallenges ids={["duplicate"]} />
      <Stmt kind="تذکر" no={2} name="کلید تکراری" variant="remark">
        <p>
          اگر دو گره برابر باشند، مقایسه نمی‌داند جست‌وجو به کدام طرف برود. تکرار را می‌شود بعداً با یک شمارنده روی همان کلید، یا با قاعدهٔ ثابتی مثل «برابرها همیشه به چپ بروند»، جا داد. آن قاعده باید در جست‌وجو، درج و حذف یکی باشد.
        </p>
        <p>
          <Tex tex={String.raw`u \in L(v),\; w \in R(v) \Rightarrow \mathrm{key}(u) < \mathrm{key}(v) < \mathrm{key}(w)`} display className="tex" />
        </p>
      </Stmt>
    </Shell>
  );
}
