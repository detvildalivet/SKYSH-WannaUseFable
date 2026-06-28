const { add, sub, mul, div, cmp, gte } = require("./decimal");

function clone(w) {
  return { ...w, holdings: { ...w.holdings }, trades: [...w.trades] };
}

function buy(wallet, market, qty, price) {
  if (cmp(qty, "0") <= 0) return { ok: false, wallet, error: "수량을 확인하세요" };
  const amount = mul(qty, price);
  if (cmp(amount, wallet.cashKRW) > 0) return { ok: false, wallet, error: "가용현금이 부족합니다" };
  const w = clone(wallet);
  w.cashKRW = sub(w.cashKRW, amount);
  const prev = w.holdings[market];
  if (prev) {
    const newQty = add(prev.qty, qty);
    const newCost = add(mul(prev.qty, prev.avgBuy), amount);
    w.holdings[market] = { qty: newQty, avgBuy: div(newCost, newQty) };
  } else {
    w.holdings[market] = { qty: qty.toString(), avgBuy: price.toString() };
  }
  w.trades = [{ market, side: "buy", qty: qty.toString(), price: price.toString(), amount, ts: Date.now() }, ...w.trades].slice(0, 100);
  return { ok: true, wallet: w };
}

function sell(wallet, market, qty, price) {
  const h = wallet.holdings[market];
  if (!h) return { ok: false, wallet, error: "보유 수량이 없습니다" };
  if (cmp(qty, "0") <= 0) return { ok: false, wallet, error: "수량을 확인하세요" };
  if (!gte(h.qty, qty)) return { ok: false, wallet, error: "보유 수량을 초과했습니다" };
  const amount = mul(qty, price);
  const w = clone(wallet);
  w.cashKRW = add(w.cashKRW, amount);
  const remain = sub(h.qty, qty);
  if (cmp(remain, "0") <= 0) {
    delete w.holdings[market];
  } else {
    w.holdings[market] = { qty: remain, avgBuy: h.avgBuy };
  }
  w.trades = [{ market, side: "sell", qty: qty.toString(), price: price.toString(), amount, ts: Date.now() }, ...w.trades].slice(0, 100);
  return { ok: true, wallet: w };
}

function totalAssets(wallet, priceMap) {
  let total = wallet.cashKRW;
  for (const [m, h] of Object.entries(wallet.holdings)) {
    const p = priceMap[m] || "0";
    total = add(total, mul(h.qty, p));
  }
  return total;
}

function limitUsage(wallet) {
  const limit = Number(wallet.initialLimit) || 0;
  if (limit <= 0) return 0;
  const used = limit - Number(wallet.cashKRW);
  return Math.max(0, Math.min(1, used / limit));
}

function holdingRatios(wallet, priceMap) {
  const total = Number(totalAssets(wallet, priceMap)) || 1;
  const rows = [{ key: "CASH", label: "현금", ratio: Number(wallet.cashKRW) / total }];
  for (const [m, h] of Object.entries(wallet.holdings)) {
    const val = Number(mul(h.qty, priceMap[m] || "0"));
    rows.push({ key: m, label: m.replace("KRW-", ""), ratio: val / total });
  }
  return rows;
}

module.exports = { buy, sell, totalAssets, limitUsage, holdingRatios };
