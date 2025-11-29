// background.js — collect response headers and serve them to content scripts

const tabHeaders = {};

chrome.runtime.onInstalled.addListener(() => {
  console.log('Tech Checker installed!');
});

// Listen to response headers for all requests and cache relevant headers per tab
chrome.webRequest.onHeadersReceived.addListener(
  (details) => {
    try {
      const tid = details.tabId;
      if (typeof tid !== 'number' || tid < 0) return;
      const hdrs = details.responseHeaders || [];
      const normalized = {};
      for (const h of hdrs) {
        if (!h || !h.name) continue;
        const name = h.name.toLowerCase();
        const value = String(h.value || '').toLowerCase();
        if (!normalized[name]) normalized[name] = value; else normalized[name] += '\n' + value;
      }
      tabHeaders[tid] = Object.assign(tabHeaders[tid] || {}, normalized);
      // Mirror to storage for debugging/persistence (lightweight)
      try { chrome.storage.session && chrome.storage.session.set({ ['headers_' + tid]: tabHeaders[tid] }); } catch (e) {}
    } catch (e) {
      console.debug('onHeadersReceived error', e);
    }
  },
  { urls: ['<all_urls>'] },
  ['responseHeaders']
);

chrome.tabs.onRemoved.addListener((tabId) => {
  delete tabHeaders[tabId];
  try { chrome.storage.session && chrome.storage.session.remove(['headers_' + tabId]); } catch (e) {}
});

// Serve cached headers to content scripts when requested
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request && request.action === 'getHeaders') {
    const tid = (sender && sender.tab && sender.tab.id) || request.tabId;
    const headers = (typeof tid === 'number' && tabHeaders[tid]) ? tabHeaders[tid] : {};
    sendResponse({ headers });
  }
});
