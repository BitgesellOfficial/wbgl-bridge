import assert from "assert";
import {
  parseConfiguredNonce,
  resolveStartingNonce,
  reserveNextNonce,
} from "../utils/nonce.js";

describe("nonce helpers", function () {
  describe("#parseConfiguredNonce", function () {
    it("uses the first populated positive integer value", function () {
      assert.equal(parseConfiguredNonce(undefined, "", "12"), 12);
    });

    it("returns zero for missing, invalid, or non-positive values", function () {
      assert.equal(parseConfiguredNonce(), 0);
      assert.equal(parseConfiguredNonce("abc"), 0);
      assert.equal(parseConfiguredNonce("-1"), 0);
      assert.equal(parseConfiguredNonce("0"), 0);
    });
  });

  describe("#resolveStartingNonce", function () {
    it("awaits the chain nonce when no local or configured nonce is available", async function () {
      let calls = 0;
      const nonce = await resolveStartingNonce(0, 0, async () => {
        calls += 1;
        return 42;
      });

      assert.equal(nonce, 42);
      assert.equal(calls, 1);
    });

    it("uses a configured nonce when it is ahead of the local nonce", async function () {
      const nonce = await resolveStartingNonce(5, 8, async () => {
        throw new Error("chain nonce should not be fetched");
      });

      assert.equal(nonce, 8);
    });

    it("keeps the local nonce when it is already ahead", async function () {
      const nonce = await resolveStartingNonce(9, 8, async () => {
        throw new Error("chain nonce should not be fetched");
      });

      assert.equal(nonce, 9);
    });
  });

  describe("#reserveNextNonce", function () {
    it("returns the nonce to send and the next local counter", function () {
      assert.deepEqual(reserveNextNonce(12), {
        nonce: 12,
        nextNonce: 13,
      });
    });
  });
});
