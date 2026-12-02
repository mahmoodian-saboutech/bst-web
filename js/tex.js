export function mountTex(root = document) {
  if (!window.katex) return;
  root.querySelectorAll("[data-tex]").forEach((el) => {
    if (el.closest(".katex")) return;
    const display = el.dataset.display === "true";
    window.katex.render(el.dataset.tex, el, {
      throwOnError: false,
      displayMode: display,
    });
  });
  expandDollars(root);
}

export function setMath(el, text) {
  el.textContent = text;
  mountTex(el);
}

function expandDollars(root) {
  if (!root.querySelectorAll) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.includes("$")) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, code, pre, textarea, option, .katex, .tex")) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const frag = document.createDocumentFragment();
    for (const part of node.nodeValue.split(/(\$[^$\n]+\$)/g)) {
      const math = part.match(/^\$(.+)\$$/);
      if (!math) {
        if (part) frag.append(document.createTextNode(part));
        continue;
      }
      const span = document.createElement("span");
      span.className = "tex";
      span.dataset.tex = math[1];
      window.katex.render(math[1], span, { throwOnError: false, displayMode: false });
      frag.append(span);
    }
    node.parentNode.replaceChild(frag, node);
  }
}
