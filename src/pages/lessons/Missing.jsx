import { PageTitle, Shell } from "../../components/Shell.jsx";
import { MathText } from "../../components/Tex.jsx";
import { SearchLesson } from "../../components/SearchLesson.jsx";

export default function Missing() {
  return (
    <Shell title="K این‌جا نیست">
      <PageTitle stageId="missing">K این‌جا نیست</PageTitle>
      <MathText as="p" className="mt-4 leading-8">
        همان درخت حروف. K را جست‌وجو کن. جایی مقایسه برابر نمی‌شود و فرزند بعدی تهی است. تابع همان‌جا None برمی‌گرداند. هزینه هنوز به اندازهٔ طول همین مسیر است، یعنی $O(h)$.
      </MathText>
      <SearchLesson
        taskId="letter-k"
        keys={["E", "C", "H", "A", "D", "F", "I", "B", "G", "J"]}
        target="K"
      />
    </Shell>
  );
}
