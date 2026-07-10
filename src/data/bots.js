// 시즌·체급별 결정론적 봇 로스터/스탯 생성. 같은 (seasonId, weightClass) 시드는
// 시즌 내내 동일한 로스터를 만들어야 하므로(다음 진입 때도 랭킹이 안정적으로 보이도록)
// 문자열 해시 → mulberry32 시드 PRNG를 사용한다(Math.random 금지).
const NICKNAME_POOL = [
  "도지대장", "샤크핀", "불장러", "존버킹", "물타기장인", "무릎매수", "떡상요정", "떡락방어자",
  "밈코인헌터", "고래사냥꾼", "익절러", "손절러", "차트요정", "물린개미", "야수의심장",
  "레버리지왕", "존버의신", "새벽매매러", "김프헌터", "청산방지단", "매집왕", "단타요정",
  "장투마스터", "코인농부", "풍선지기", "정원사길동", "펭귄투자자", "봉크마스터", "페페투자자",
  "시바술사",
];

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// mulberry32: 32비트 정수 시드 → [0,1) 결정론적 난수 스트림
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rng) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateBots(seasonId, weightClass, count) {
  const rng = mulberry32(hashSeed(`${seasonId}:${weightClass}`));
  const shuffled = shuffle(NICKNAME_POOL, rng);
  return shuffled.slice(0, count).map((nickname) => ({
    nickname,
    seed: hashSeed(`${seasonId}:${weightClass}:${nickname}`),
  }));
}

// seasonProgress(0~1) 진행도에 따라 살아있는 느낌을 주도록 봇별 시드로 편차를 준다.
function botStats(bot, seasonProgress) {
  const rng = mulberry32(bot.seed);
  const drift = (rng() * 2 - 1) * 30; // -30 ~ +30
  const returnPct = drift * Math.max(0, Math.min(1, seasonProgress));
  const maxDrawdown = Math.min(1, rng() * 0.5);
  const activityPoints = Math.floor(rng() * 250);
  return { returnPct, maxDrawdown, activityPoints };
}

module.exports = { NICKNAME_POOL, generateBots, botStats };
