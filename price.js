// Teaching code for the class. A ticket shop: the price after a coupon.
function finalPrice(price, percentOff) {
  return price - price * (percentOff / 100);
}
module.exports = { finalPrice };
