const { buy, sell, totalAssets, limitUsage } = require("../src/utils/wallet");

const base = () => ({ cashKRW: "1000000", initialLimit: "1000000", holdings: {}, trades: [] });

test("매수: 현금 차감 + 보유 증가", () => {
  const r = buy(base(), "KRW-DOGE", "100", "180");
  expect(r.ok).toBe(true);
  expect(r.wallet.cashKRW).toBe("982000"); // 1000000 - 18000
  expect(r.wallet.holdings["KRW-DOGE"].qty).toBe("100");
});
test("매수: 현금 초과 거부", () => {
  const r = buy(base(), "KRW-DOGE", "100000", "180");
  expect(r.ok).toBe(false);
});
test("부동소수 미소수량 매도 — 전량 매도시 잔량 0 및 키 제거", () => {
  let w = base();
  w = buy(w, "KRW-DOGE", "0.0001", "180").wallet;
  expect(w.holdings["KRW-DOGE"].qty).toBe("0.0001");
  const r = sell(w, "KRW-DOGE", "0.0001", "200");
  expect(r.ok).toBe(true);
  expect(r.wallet.holdings["KRW-DOGE"]).toBeUndefined(); // 잔존 미소수량 없음
});
test("매도: 보유 초과 거부", () => {
  let w = buy(base(), "KRW-DOGE", "100", "180").wallet;
  const r = sell(w, "KRW-DOGE", "101", "200");
  expect(r.ok).toBe(false);
});
test("totalAssets = 현금 + 평가금액", () => {
  let w = buy(base(), "KRW-DOGE", "100", "180").wallet; // cash 982000, 100개
  expect(totalAssets(w, { "KRW-DOGE": "200" })).toBe("1002000"); // 982000 + 20000
});
test("limitUsage = 투입비중", () => {
  let w = buy(base(), "KRW-DOGE", "100", "180").wallet; // 18000 투입
  expect(limitUsage(w)).toBeCloseTo(0.018);
});
