'use strict';

function classifyParis(minTemp, wetTemp) {
  if (!Number.isFinite(minTemp) || !Number.isFinite(wetTemp)) return null;
  if (wetTemp <= -5) return 'outdoor';
  if (minTemp <= -2) return 'shelter';
  return 'indoor';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = classifyParis;
} else {
  globalThis.classifyParis = classifyParis;
}
