window.StyleEngine = (() => {
  const processed = new WeakSet();

  function isRTL(text) {
    return /[\u0600-\u06FF]/.test(text);
  }

  function isSafe(el) {
    return el.closest("code, pre, a, button, svg");
  }

  function apply(el) {
    if (!el || processed.has(el)) return;

    el.style.direction = "rtl";
    el.style.textAlign = "right";
    el.style.unicodeBidi = "plaintext";

    el.style.fontFamily =
      "Vazirmatn, system-ui, sans-serif";

    processed.add(el);
  }

  function processTextNode(node) {
    if (!node?.parentElement) return;

    const el = node.parentElement;
    const text = node.textContent?.trim();

    if (!text) return;
    if (!isRTL(text)) return;
    if (isSafe(el)) return;

    apply(el);
  }

  return { processTextNode };
})();