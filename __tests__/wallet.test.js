const { buy, sell, totalAssets, limitUsage, holdingRate } = require("../src/utils/wallet");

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

test("holdingRate: 매수가와 현재가가 같으면 0% (본전 = 0% 기준선)", () => {
  expect(holdingRate("180", "180")).toBe(0);
});
test("holdingRate: 매수가 대비 등락률 계산 (시장 24h 등락률과 무관)", () => {
  expect(holdingRate("180", "198")).toBeCloseTo(0.1); // +10%
  expect(holdingRate("200", "180")).toBeCloseTo(-0.1); // -10%
});
test("holdingRate: 매수 정보/현재가 없으면 0", () => {
  expect(holdingRate(null, "180")).toBe(0);
  expect(holdingRate("180", null)).toBe(0);
  expect(holdingRate("0", "180")).toBe(0);
});
