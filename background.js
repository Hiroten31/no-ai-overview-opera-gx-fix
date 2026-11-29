// Minimal alternative to declarativeNetRequest.
// Watches top-level Google search navigations and adds tbs=1.
chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  // Ignore subframes.
  if (details.frameId !== 0) return;

  let url;
  try {
    url = new URL(details.url);
  } catch {
    return;
  }

  // Only modify Google search result pages.
  if (url.hostname !== "www.google.com" || url.pathname !== "/search") {
    return;
  }

  // Avoid redirect loops and preserve an existing tbs value.
  if (url.searchParams.has("tbs")) return;

  url.searchParams.set("tbs", "1");

  // Start a replacement navigation in the same tab.
  chrome.tabs.update(details.tabId, { url: url.toString() });
});
