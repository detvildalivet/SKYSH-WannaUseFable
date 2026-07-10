const { generateBots, botStats } = require("../src/data/bots");

test("generateBots: 동일 (seasonId, weightClass) → 동일 로스터(결정론)", () => {
  const a = generateBots("2026-07", "mid", 10);
  const b = generateBots("2026-07", "mid", 10);
  expect(a.map((x) => x.nickname)).toEqual(b.map((x) => x.nickname));
});
test("generateBots: 닉네임은 로스터 내에서 유니크", () => {
  const bots = generateBots("2026-07", "large", 15);
  const names = bots.map((x) => x.nickname);
  expect(new Set(names).size).toBe(names.length);
});
test("generateBots: 요청 개수만큼 생성", () => {
  expect(generateBots("2026-07", "small", 12).length).toBe(12);
});
test("generateBots: 체급이 다르면 로스터도 달라짐", () => {
  const small = generateBots("2026-07", "small", 10).map((x) => x.nickname);
  const large = generateBots("2026-07", "large", 10).map((x) => x.nickname);
  expect(small).not.toEqual(large);
});
test("botStats: 동일 봇 + 동일 시즌진행도 → 동일 스탯(결정론)", () => {
  const bot = generateBots("2026-07", "mid", 5)[0];
  const s1 = botStats(bot, 0.5);
  const s2 = botStats(bot, 0.5);
  expect(s1).toEqual(s2);
});
test("botStats: 최대낙폭은 0~1 범위, 활동포인트는 0 이상", () => {
  const bot = generateBots("2026-07", "mid", 5)[2];
  const s = botStats(bot, 0.8);
  expect(s.maxDrawdown).toBeGreaterThanOrEqual(0);
  expect(s.maxDrawdown).toBeLessThanOrEqual(1);
  expect(s.activityPoints).toBeGreaterThanOrEqual(0);
});
