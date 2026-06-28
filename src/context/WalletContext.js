import { createContext, useContext, useEffect, useState } from "react";
import { getJSON, setJSON } from "../store/storage";
import { buy, sell } from "../utils/wallet";
import { THRESHOLDS } from "../data/coins";

const WalletCtx = createContext(null);
const WALLET_KEY = "wallet";

export function WalletProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [wallet, setWallet] = useState(null);
  const [lastEvent, setLastEvent] = useState(null);

  useEffect(() => {
    (async () => { setWallet(await getJSON(WALLET_KEY)); setReady(true); })();
  }, []);

  async function persist(w) { setWallet(w); await setJSON(WALLET_KEY, w); }

  async function seed(limit) {
    const existing = await getJSON(WALLET_KEY);
    if (existing) { setWallet(existing); return existing; }
    const w = { cashKRW: String(limit), initialLimit: String(limit), holdings: {}, trades: [] };
    await persist(w);
    return w;
  }

  function classify(amount) {
    const n = Number(amount);
    if (n >= THRESHOLDS.whale) return "whale";
    if (n <= THRESHOLDS.small) return "small";
    return null;
  }

  async function doBuy(market, qty, price) {
    const r = buy(wallet, market, qty, price);
    if (!r.ok) return r;
    await persist(r.wallet);
    const amount = r.wallet.trades[0].amount;
    const type = classify(amount);
    if (type) setLastEvent({ type, side: "buy", market, ts: Date.now() });
    return r;
  }

  async function doSell(market, qty, price) {
    const r = sell(wallet, market, qty, price);
    if (!r.ok) return r;
    await persist(r.wallet);
    const amount = r.wallet.trades[0].amount;
    const type = classify(amount);
    if (type) setLastEvent({ type, side: "sell", market, ts: Date.now() });
    return r;
  }

  function clearEvent() { setLastEvent(null); }

  return (
    <WalletCtx.Provider value={{ ready, wallet, seed, doBuy, doSell, lastEvent, clearEvent }}>
      {children}
    </WalletCtx.Provider>
  );
}

export const useWallet = () => useContext(WalletCtx);
