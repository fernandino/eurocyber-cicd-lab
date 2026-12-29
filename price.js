// Teaching code for the class. A ticket shop: the price after a coupon.
function finalPrice(price, percentOff) {
  return Math.max(0, price - price * percentOff);
}
module.exports = { finalPrice };
