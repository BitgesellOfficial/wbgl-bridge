import assert from "assert";
import {
  isFailedReceipt,
  shouldExpirePendingReceipt,
} from "../utils/transactionStatus.js";

describe("submitted transaction status helpers", function () {
  describe("#isFailedReceipt", function () {
    it("detects failed receipt status shapes", function () {
      assert.equal(isFailedReceipt({ status: false }), true);
      assert.equal(isFailedReceipt({ status: 0 }), true);
      assert.equal(isFailedReceipt({ status: "0" }), true);
      assert.equal(isFailedReceipt({ status: "0x0" }), true);
    });

    it("ignores successful or missing receipt status", function () {
      assert.equal(isFailedReceipt({ status: true }), false);
      assert.equal(isFailedReceipt({ status: 1 }), false);
      assert.equal(isFailedReceipt({}), false);
      assert.equal(isFailedReceipt(null), false);
    });
  });

  describe("#shouldExpirePendingReceipt", function () {
    it("expires only when the configured check limit is reached", function () {
      assert.equal(shouldExpirePendingReceipt(179, 180), false);
      assert.equal(shouldExpirePendingReceipt(180, 180), true);
      assert.equal(shouldExpirePendingReceipt(181, 180), true);
    });

    it("keeps pending transactions open when expiry is disabled", function () {
      assert.equal(shouldExpirePendingReceipt(180, 0), false);
      assert.equal(shouldExpirePendingReceipt(180, -1), false);
    });
  });
});
