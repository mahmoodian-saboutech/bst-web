export function mountTex(root = document) {
  if (!window.katex) return;
  root.querySelectorAll("[data-tex]").forEach((el) => {
    const display = el.dataset.display === "true";
    window.katex.render(el.dataset.tex, el, {
      throwOnError: false,
      displayMode: display,
    });
  });
}
