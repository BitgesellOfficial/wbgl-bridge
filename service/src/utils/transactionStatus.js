export const isFailedReceipt = (receipt) => {
  if (!receipt || !Object.prototype.hasOwnProperty.call(receipt, "status")) {
    return false;
  }

  return [false, 0, 0n, "0", "0x0"].includes(receipt.status);
};

export const shouldExpirePendingReceipt = (txChecks, maxChecks) =>
  Number.isFinite(maxChecks) && maxChecks > 0 && txChecks >= maxChecks;
