import { PageTitle, Shell } from "../../components/Shell.jsx";
import { DeleteLesson } from "../../components/DeleteLesson.jsx";

export default function Delete() {
  return (
    <Shell title="حذف ۱">
      <PageTitle stageId="leaf">حذف ۱</PageTitle>
      <p className="mt-4 leading-8">
        اول گره را با جست‌وجو پیدا می‌کنیم. بعد تعداد فرزند مستقیم را می‌شماریم، نه نوه‌ها را. اگر هیچ فرزندی نباشد، گره فقط از پدرش جدا می‌شود و درخت همان BST می‌ماند.
      </p>
      <DeleteLesson taskId="leaf" keyValue={1} />
    </Shell>
  );
}
