import { PageTitle, Shell } from "../../components/Shell.jsx";
import { DeleteLesson } from "../../components/DeleteLesson.jsx";

export default function DeleteOne() {
  return (
    <Shell title="حذف ۱۴">
      <PageTitle stageId="one">حذف ۱۴</PageTitle>
      <p className="mt-4 leading-8">
        اگر گره فقط یک فرزند داشته باشد، همان فرزند با تمام زیردرختش جای گره را می‌گیرد. پیوند پدر به این فرزند عوض می‌شود. ترتیب کلیدها به‌هم نمی‌ریزد، چون آن زیردرخت از قبل در سمت درست بوده است.
      </p>
      <DeleteLesson taskId="one" keyValue={14} />
    </Shell>
  );
}
