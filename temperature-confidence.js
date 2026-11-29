'use strict';

function getTemperatureConfidence(plant) {
  const fields = ['minTemp', 'maxTemp'];
  const presentFields = fields.filter(field => Number.isFinite(plant[field]));
  const sourceCounts = presentFields.map(field => {
    const sources = plant.temperatureSources?.[field];
    return Array.isArray(sources)
      ? new Set(sources
        .filter(source => typeof source?.url === 'string' && typeof source.claim === 'string' && source.claim.trim())
        .map(source => source.url)).size
      : 0;
  });

  if (!sourceCounts.some(Boolean)) return 'unverified';
  if (sourceCounts.some(count => count === 0)) return 'low';
  return sourceCounts.every(count => count >= 2) ? 'high' : 'medium';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getTemperatureConfidence;
} else {
  globalThis.getTemperatureConfidence = getTemperatureConfidence;
}
