const BASE = "https://api.upbit.com/v1/ticker";

const MOCK_PRICES = {
  "KRW-DOGE": { price: "184.2", rate: 0.032 },
  "KRW-MEW": { price: "5.1", rate: -0.012 },
  "KRW-SHIB": { price: "0.0231", rate: 0.008 },
  "KRW-PEPE": { price: "0.0152", rate: -0.025 },
  "KRW-BONK": { price: "0.0287", rate: 0.041 },
  "KRW-PENGU": { price: "32.5", rate: 0.011 },
  "KRW-USDT": { price: "1380", rate: 0.002 },
};

function parseTickers(json) {
  const out = {};
  for (const t of json) {
    out[t.market] = { price: String(t.trade_price), rate: Number(t.signed_change_rate) };
  }
  return out;
}

async function fetchTickers(markets) {
  const url = `${BASE}?markets=${markets.join(",")}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error("ticker http " + res.status);
    return parseTickers(await res.json());
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { parseTickers, fetchTickers, MOCK_PRICES, BASE };
