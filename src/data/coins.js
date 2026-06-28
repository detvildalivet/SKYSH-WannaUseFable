const COINS = [
  { market: "KRW-DOGE", name: "도지코인", nick: "DOGE", dp: 4, sprite: require("../../assets/characters/doge.png") },
  { market: "KRW-MEW", name: "캣인어독스월드", nick: "MEW", dp: 2, sprite: require("../../assets/characters/mew.png") },
  { market: "KRW-SHIB", name: "시바이누", nick: "SHIB", dp: 0, sprite: require("../../assets/characters/shib.png") },
  { market: "KRW-PEPE", name: "페페", nick: "PEPE", dp: 0, sprite: require("../../assets/characters/pepe.png") },
  { market: "KRW-BONK", name: "봉크", nick: "BONK", dp: 0, sprite: require("../../assets/characters/bonk.png") },
  { market: "KRW-PENGU", name: "퍼지펭귄", nick: "PENGU", dp: 2, sprite: require("../../assets/characters/pengu.png") },
];
const USDT_MARKET = "KRW-USDT";
const ALL_MARKETS = [...COINS.map((c) => c.market), USDT_MARKET];
const THRESHOLDS = { small: 50000, whale: 1000000 };
module.exports = { COINS, USDT_MARKET, ALL_MARKETS, THRESHOLDS };
