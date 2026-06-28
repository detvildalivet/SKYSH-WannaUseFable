const { normalizePosition, charX, marketMood, kimchiSign } = require("../src/utils/market");

test("rate 0 이면 중앙 0.5", () => {
  expect(normalizePosition(0)).toBeCloseTo(0.5);
});
test("상승 상한 클램프 → 1", () => {
  expect(normalizePosition(0.5, 0.2)).toBe(1);
});
test("하락 하한 클램프 → 0", () => {
  expect(normalizePosition(-0.5, 0.2)).toBe(0);
});
test("charX: 중앙값이면 트랙 가운데", () => {
  // trackWidth 300, charWidth 60, pad 0 → 사용가능 240, 중앙 0.5 → 120
  expect(charX(0, 300, 60, 0, 0.2)).toBe(120);
});
test("marketMood: 평균 음수면 cloudy", () => {
  expect(marketMood([-0.1, 0.02, -0.05])).toBe("cloudy");
  expect(marketMood([0.1, 0.02, 0.05])).toBe("sunny");
});
test("kimchiSign: USDT 변동률 음수면 rain", () => {
  expect(kimchiSign(-0.01)).toBe("rain");
  expect(kimchiSign(0.01)).toBe("shine");
});
