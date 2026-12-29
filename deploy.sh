#!/usr/bin/env bash
# Teaching deploy. It publishes nothing: it opens the package that arrived and prints the price the shop would show.
set -euo pipefail
COUPON=150
node -p "'deploy: a 100 ticket with a $COUPON percent coupon costs ' + require('./price.js').finalPrice(100, $COUPON)"
echo "deploy: no-op, nothing left GitHub"
