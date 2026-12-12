import { DefinitionChallenges } from "../../components/DefinitionChallenge.jsx";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { Tex } from "../../components/Tex.jsx";

export default function Skew() {
  return (
    <Shell title="مورب هنوز معتبر است">
      <PageTitle stageId="skew">مورب هنوز معتبر است</PageTitle>
      <p className="mt-3 leading-7">مورب بودن اعتبار را عوض نمی‌کند. اگر هر کلید از جدهای سمت چپش بزرگ‌تر باشد، زنجیره هنوز BST است. این درخت را قضاوت کن.</p>
      <DefinitionChallenges ids={["skew"]} />
      <Stmt kind="گزاره" no={2} name="تهی، تک‌گره، مورب" variant="proposition">
        <p>
          درخت تهی یک BST معتبر است؛ هیچ گره‌ای نیست که نامساوی را بشکند. یک گرهٔ تنها هم معتبر است، چون هر دو زیردرختش تهی‌اند. زنجیرهٔ مورب فقط جست‌وجو را دراز می‌کند و اعتبار را عوض نمی‌کند.
        </p>
        <p>
          <Tex tex={String.raw`\mathrm{BST}(\emptyset) \qquad L(v)=R(v)=\emptyset \Rightarrow \mathrm{BST}(v)`} display className="tex" />
        </p>
      </Stmt>
    </Shell>
  );
}
