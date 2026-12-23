// Fit each embedded MicroSim's iframe to its content, so that nothing is cut off on a phone.
//
// A sim posts { type: 'microsim-height', height } whenever its content changes height (see reportHeight() in
// src/sim-kit/slate-kit.js and docs/sims/shared-libs/poster-kit.js). The height attribute in the Markdown is the
// smallest height used, so pages do not jump on wide screens, and sims that never report keep that height.
(function () {
  const TALLEST = 6000;  // px; ignore anything larger as a mistake

  window.addEventListener('message', event => {
    const data = event.data;
    if (!data || data.type !== 'microsim-height') return;
    if (!Number.isInteger(data.height) || data.height < 1 || data.height > TALLEST) return;
    // Matching the sender, not its address, works wherever the book is deployed.
    const frame = [...document.querySelectorAll('iframe')].find(f => f.contentWindow === event.source);
    if (!frame) return;
    const floor = parseInt(frame.getAttribute('height'), 10);
    if (!floor) return;  // sized some other way, so leave it alone
    const border = frame.offsetHeight - frame.clientHeight;
    const height = `${Math.max(floor, data.height + border)}px`;
    if (frame.style.height !== height) frame.style.height = height;
  });

  // A sim that loaded before this script has already sent its height, so ask for it again.
  for (const frame of document.querySelectorAll('iframe[height]')) {
    frame.contentWindow.postMessage({ type: 'microsim-height-request' }, '*');
  }
})();
