export const parseConfiguredNonce = (...values) => {
  for (const value of values) {
    if (value === undefined || value === null || value === "") {
      continue;
    }
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }
  return 0;
};

export const resolveStartingNonce = async (
  currentNonce,
  configuredNonce,
  fetchCurrentNonce,
) => {
  if (currentNonce === 0 && configuredNonce === 0) {
    return await fetchCurrentNonce();
  }
  if (configuredNonce > 0 && configuredNonce > currentNonce) {
    return configuredNonce;
  }
  return currentNonce;
};

export const reserveNextNonce = (currentNonce) => ({
  nonce: currentNonce,
  nextNonce: currentNonce + 1,
});
