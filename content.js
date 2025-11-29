// content.js — Web Reveal Site Technology Detection
// Uses techDetector.js library for 500+ technology detection

function detectTech() {
  // Use the techDetector.js library for detection
  if (window.detectTechnologies && typeof window.detectTechnologies === 'function') {
    return window.detectTechnologies();
  }
  // Fallback if library isn't loaded
  console.warn('techDetector.js library not loaded yet');
  return [];
}

// --- Message listener for popup requests ---
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getTech") {
    sendResponse({ tech: detectTech() });
  }
});