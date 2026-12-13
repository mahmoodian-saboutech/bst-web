import { useMemo, useState } from "react";
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassCard,
  GlassTabs,
} from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { toast } from "@/components/liquid-glass/glass-toast";
import { BST, inorder } from "@/lib/bst.js";
import { SIDES, compareExpect, explainCompare } from "@/lib/runner.js";
import { ChoicePanel, usePlayFrames } from "@/components/ChoicePanel.jsx";
import { PageTitle, Shell } from "@/components/Shell.jsx";
import { TreeView } from "@/components/TreeView.jsx";

export default function Playground() {
  const [tree, setTree] = useState(() => BST.fromKeys([8, 3, 10, 1, 6, 14]));
  const [keyInput, setKeyInput] = useState("");
  const [view, setView] = useState({});
  const [frames, setFrames] = useState(null);
  const [pendingInsert, setPendingInsert] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState("insert");

  const orderText = useMemo(() => {
    const keys = inorder(tree.root);
    return keys.length ? keys.join(" ، ") : "درخت خالی است.";
  }, [tree]);

  const play = usePlayFrames(frames || [], {
    autoStart: Boolean(frames?.length),
    onDone() {
      if (pendingInsert != null) {
        const key = pendingInsert;
        setTree((prev) => {
          const next = prev.clone();
          next.insert(key);
          setView({ foundId: next.search(key)?.id });
          return next;
        });
        setPendingInsert(null);
        toast.success(`کلید ${key} درج شد`);
      }
      if (pendingDelete != null) {
        const key = pendingDelete;
        setTree((prev) => {
          const next = prev.clone();
          next.delete(key);
          return next;
        });
        setView({});
        setPendingDelete(null);
        toast.success(`کلید ${key} حذف شد`);
      }
      setFrames(null);
      setBusy(false);
    },
  });

  function numberKey() {
    const value = Number(keyInput);
    return Number.isFinite(value) ? value : null;
  }

  function operate(kind = mode) {
    if (busy) return;
    const key = numberKey();
    if (key === null) {
      toast("یک کلید عددی بنویس");
      return;
    }
    setBusy(true);
    if (kind === "search") startSearch(key);
    else if (kind === "insert") startInsert(key);
    else startDelete(key);
  }

  function startSearch(key) {
    if (!tree.root) {
      setBusy(false);
      return;
    }
    setPendingInsert(null);
    setPendingDelete(null);
    setFrames(buildSearchFrames(tree, key, setView));
  }

  function startInsert(key) {
    if (tree.search(key)) {
      startSearch(key);
      return;
    }
    if (!tree.root) {
      const next = tree.clone();
      next.insert(key);
      setTree(next);
      setView({ foundId: next.root.id });
      setBusy(false);
      toast.success(`کلید ${key} درج شد`);
      return;
    }
    setPendingDelete(null);
    setPendingInsert(key);
    setFrames(buildInsertFrames(tree, key, setView));
  }

  function startDelete(key) {
    const node = tree.search(key);
    if (!node) {
      startSearch(key);
      return;
    }
    const count = Number(Boolean(node.left)) + Number(Boolean(node.right));
    setPendingInsert(null);
    setPendingDelete(key);
    setFrames([
      {
        prompt: `حذف ${key}. چند فرزند مستقیم دارد؟`,
        choices: [
          { id: "0", label: "۰" },
          { id: "1", label: "۱" },
          { id: "2", label: "۲" },
        ],
        expect: String(count),
        ok: "تشخیص حالت درست بود.",
        wrong: { default: "فقط فرزند چپ و راستِ خود گره را بشمار." },
        show() {
          setView({ currentId: node.id, foundId: node.id });
        },
      },
    ]);
  }

  return (
    <Shell title="آزمایشگاه" wide>
      <PageTitle stageId="playground">آزمایشگاه</PageTitle>
      <p className="mt-4 max-w-3xl leading-8">
        درخت با کلیدهای ۸، ۳، ۱۰، ۱، ۶ و ۱۴ شروع شده است. اول ۷ را درج کن و در هر گره خودت بگو مسیر به چپ
        می‌رود یا به راست. بعد می‌توانی جست‌وجو یا حذف هم امتحان کنی. میان‌ترتیب اگر صعودی بماند، درخت هنوز BST
        است.
      </p>
      <GlassCard tint={0.55} blur={6} className="mt-3 px-4 py-3">
        <p className="relative z-10 text-sm leading-7">
          تمرین: کلید ۷ را بنویس و درج را بزن. در هر گره خودت بگو مسیر به چپ می‌رود یا به راست.
        </p>
      </GlassCard>
      <form className="mt-3 flex flex-wrap items-center gap-3" onSubmit={(e) => e.preventDefault()}>
        <GlassInput
          type="number"
          size="lg"
          className="w-36"
          placeholder="کلید"
          value={keyInput}
          onValueChange={(v) => setKeyInput(String(v ?? ""))}
          clearable={false}
        />
        <GlassTabs
          aria-label="عملیات"
          size="lg"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: "insert", label: "درج" },
            { value: "search", label: "جست‌وجو" },
            { value: "delete", label: "حذف" },
          ]}
        />
        <GlassButton
          type="button"
          size="lg"
          material="tinted"
          className="bg-pine text-white"
          disabled={busy}
          onClick={() => operate()}
        >
          اجرا
        </GlassButton>
        <GlassButtonGroup size="lg" aria-label="ابزار آزمایشگاه">
          <GlassButtonGroupItem
            disabled={busy}
            onClick={() => {
              setTree(new BST());
              setView({});
              toast("درخت تازه ساخته شد");
            }}
          >
            درخت تازه
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </form>
      <TreeView root={tree.root} {...view} />
      <p className="mt-3 text-sm">میان‌ترتیب: {orderText}</p>
      {frames ? (
        <ChoicePanel
          prompt={play.prompt}
          choices={play.choices}
          note={play.note}
          noteTone={play.noteTone}
          disabled={play.locked}
          onChoose={play.choose}
        />
      ) : null}
    </Shell>
  );
}

function buildSearchFrames(tree, key, setView) {
  const frames = [];
  let node = tree.root;
  const path = [];
  while (node) {
    path.push(node.id);
    const expect = compareExpect(key, node.key);
    const current = node.id;
    const snapshot = [...path];
    frames.push({
      prompt: `جست‌وجوی ${key} در گره ${node.key}.`,
      choices: SIDES,
      expect,
      ok: explainCompare(key, node.key)[expect],
      wrong: explainCompare(key, node.key),
      show() {
        setView({ currentId: current, pathIds: snapshot, foundId: expect === "eq" ? current : null });
      },
    });
    if (expect === "eq") break;
    const next = expect === "left" ? node.left : node.right;
    if (!next) {
      frames.push({
        prompt: "ادامهٔ مسیر وجود ندارد.",
        choices: [{ id: "absent", label: "پیدا نشد" }],
        expect: "absent",
        ok: "کلید در درخت نیست.",
        wrong: { default: "مسیر به برگ ختم شده است." },
        show() {
          setView({ currentId: current, pathIds: snapshot });
        },
      });
      break;
    }
    node = next;
  }
  return frames;
}

function buildInsertFrames(tree, key, setView) {
  const frames = [];
  let node = tree.root;
  const path = [];
  while (node) {
    path.push(node.id);
    const expect = compareExpect(key, node.key);
    const current = node.id;
    const snapshot = [...path];
    frames.push({
      prompt: `درج ${key}؛ مقایسه با ${node.key}.`,
      choices: SIDES,
      expect,
      ok: explainCompare(key, node.key)[expect],
      wrong: explainCompare(key, node.key),
      show() {
        setView({ currentId: current, pathIds: snapshot });
      },
    });
    node = expect === "left" ? node.left : node.right;
  }
  return frames;
}
