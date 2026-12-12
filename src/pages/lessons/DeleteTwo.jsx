import { PageTitle, Shell } from "../../components/Shell.jsx";
import { DeleteLesson } from "../../components/DeleteLesson.jsx";
import { Stmt } from "../../components/Stmt.jsx";

export default function DeleteTwo() {
  return (
    <Shell title="حذف ۳">
      <PageTitle stageId="two">حذف ۳</PageTitle>
      <Stmt kind="لم" no={1} name="جانشین" variant="lemma">
        <p>
          وقتی گره دو فرزند دارد، کلیدش را با کمینهٔ زیردرخت راست عوض می‌کنیم؛ آن جانشین فرزند چپ ندارد و
          بعد با یکی از دو حالت ساده‌تر حذف می‌شود. ترتیب میان‌ترتیب حفظ می‌شود.
        </p>
      </Stmt>
      <p className="mt-4 leading-8">
        تمرین: گره ۳ دو فرزند دارد. اول تعداد فرزند را بگو، بعد بگو کدام کلید جای ۳ را می‌گیرد.
      </p>
      <DeleteLesson taskId="two" keyValue={3} />
    </Shell>
  );
}
