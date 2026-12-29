// THE BUG that travels through the class: a "cleaner" line without the division.
function finalPrice(price, percentOff) {
  return Math.max(0, price - price * percentOff);
}
module.exports = { finalPrice };
