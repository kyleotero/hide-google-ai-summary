function hideAIOverview() {
  document
    .querySelectorAll('[data-al="AI overview is ready"]')
    .forEach((el) => {
      el.style.setProperty("display", "none", "important");
    });
}

hideAIOverview();

new MutationObserver(hideAIOverview).observe(document.documentElement, {
  childList: true,
  subtree: true,
});
