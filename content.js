let timer;

function scan() {
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT
  );

  let node;
  while ((node = walker.nextNode())) {
    window.StyleEngine?.processTextNode(node);
  }
}

function run() {
  clearTimeout(timer);
  timer = setTimeout(scan, 150);
}

const observer = new MutationObserver(run);

observer.observe(document.body, {
  childList: true,
  subtree: true
});

scan();