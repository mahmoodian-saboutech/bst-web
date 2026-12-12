import { PageTitle, Shell } from "../../components/Shell.jsx";
import { MathText } from "../../components/Tex.jsx";
import { InsertLesson } from "../../components/InsertLesson.jsx";

export default function Insert() {
  return (
    <Shell title="۷ را درج کن">
      <PageTitle stageId="insert">۷ را درج کن</PageTitle>
      <MathText as="p" className="mt-4 leading-8">
        درج همان جست‌وجو است تا به یک فرزند تهی برسی. گرهٔ جدید آنجا ساخته می‌شود و پدرش همان گرهٔ آخر است. اگر کلید از همه کوچک‌تر باشد، این مسیر تا چپ‌ترین جای خالی ادامه پیدا می‌کند. هزینه باز هم $O(h)$ است.
      </MathText>
      <InsertLesson taskId="insert-7" keyValue={7} />
    </Shell>
  );
}
