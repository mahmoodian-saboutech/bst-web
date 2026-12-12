import { PageTitle, Shell } from "../../components/Shell.jsx";
import { InsertLesson } from "../../components/InsertLesson.jsx";

export default function Repeat() {
  return (
    <Shell title="۶ از قبل هست">
      <PageTitle stageId="repeat">۶ از قبل هست</PageTitle>
      <p className="mt-4 leading-8">
        همان مسیر درج را برو. این بار کلید با یک گرهٔ موجود برابر می‌شود. در این درس گرهٔ تازه ساخته نمی‌شود. اگر
        بخواهیم تکرار را نگه داریم، باید یک قاعدهٔ جدا و ثابت برای همهٔ عمل‌ها داشته باشیم.
      </p>
      <InsertLesson taskId="insert-6" keyValue={6} />
    </Shell>
  );
}
