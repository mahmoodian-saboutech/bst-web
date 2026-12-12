import { CodeBlock } from "../../components/CodeBlock.jsx";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { MathText } from "../../components/Tex.jsx";
import { SearchLesson } from "../../components/SearchLesson.jsx";

const CODE = `def search(node, label):
    if node is None or node.label == label:
        return node
    elif node.label > label:
        return search(node.leftChild, label)
    else:
        return search(node.rightChild, label)`;

export default function Search() {
  return (
    <Shell title="G را پیدا کن">
      <PageTitle stageId="search">G را پیدا کن</PageTitle>
      <p className="mt-4 leading-8">
        از ریشه شروع کن. اگر هدف کوچک‌تر است فقط چپ، اگر بزرگ‌تر است فقط راست، اگر برابر است همان گره است. این درخت با ترتیب E، C، H، A، D، F، I، B، G، J ساخته شده. G زیر H و سمت راست F نشسته است.
      </p>
      <SearchLesson
        taskId="letter-g"
        keys={["E", "C", "H", "A", "D", "F", "I", "B", "G", "J"]}
        target="G"
      />
      <CodeBlock code={CODE} title="کد جست‌وجو" />
    </Shell>
  );
}
