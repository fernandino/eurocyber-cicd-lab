const test = require("node:test");
const assert = require("node:assert");
const { finalPrice } = require(process.env.PRICE_FILE || "./price.js");
test("a 10 percent coupon on a 100 ticket leaves 90", () => {
  assert.strictEqual(finalPrice(100, 10), 90);
});
test("without a coupon the ticket keeps its price", () => {
  assert.strictEqual(finalPrice(100, 0), 100);
});
