'use strict';

function classifyParis(minTemp) {
  if (!Number.isFinite(minTemp)) return null;
  if (minTemp <= -2) return 'shelter';
  return 'indoor';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = classifyParis;
} else {
  globalThis.classifyParis = classifyParis;
}
