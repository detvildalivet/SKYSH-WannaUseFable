import { useEffect, useState } from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { useTicker } from "../../src/hooks/useTicker";
import { useWallet } from "../../src/context/WalletContext";
import { COINS, ALL_MARKETS } from "../../src/data/coins";
import { marketMood, marketAvg, kimchiSign, spriteSize } from "../../src/utils/market";
import { pct } from "../../src/utils/format";
import GardenScene from "../../src/components/GardenScene";
import Weather from "../../src/components/Weather";
import GuideBlocks from "../../src/components/GuideBlocks";
import Character from "../../src/components/Character";
import CatPicnic from "../../src/components/CatPicnic";
import BalloonWhale from "../../src/components/BalloonWhale";
import theme from "../../src/theme";

const mewSprite = COINS.find((c) => c.market === "KRW-MEW").sprite;

function HudPill({ label, value, color }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Text style={{ fontFamily: theme.font.pixel, fontSize: 10, color: theme.colors.sub, includeFontPadding: false }}>{label} </Text>
      <Text style={{ fontFamily: theme.font.pixel, fontSize: 11, color, includeFontPadding: false }}>{value}</Text>
    </View>
  );
}

export default function Garden() {
  const { width, height } = useWindowDimensions();
  const { prices, rates } = useTicker(ALL_MARKETS);
  const { wallet, lastEvent, clearEvent } = useWallet();
  const [cat, setCat] = useState(false);
  const [whale, setWhale] = useState(false);

  useEffect(() => {
    if (!lastEvent) return;
    if (lastEvent.type === "small") setCat(true);
    if (lastEvent.type === "whale") setWhale(true);
    clearEvent();
  }, [lastEvent]);

  const sceneW = width - theme.spacing.md * 2;
  const sceneH = Math.max(460, height - 220);
  const groundH = Math.round(sceneH * 0.16);
  const trackTop = 64;
  const trackHeight = sceneH - trackTop - groundH - 6;
  const groundTop = sceneH - groundH;

  const owned = COINS.filter(
    (c) => wallet?.holdings[c.market] && Number(wallet.holdings[c.market].qty) > 0
  );
  const count = owned.length;
  const size = spriteSize(sceneW, count);

  const avg = marketAvg(COINS.map((c) => rates[c.market] || 0));
  const mood = marketMood(COINS.map((c) => rates[c.market] || 0));
  const usdtRate = rates["KRW-USDT"] || 0;
  const kimp = kimchiSign(usdtRate);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.sky, padding: theme.spacing.md }}>
      <View style={{ width: sceneW }}>
        <GardenScene height={sceneH} mood={mood} groundH={groundH}>
          {/* 상단 HUD: 시장 평균 · 김프 */}
          <View
            style={{
              position: "absolute",
              top: theme.spacing.sm,
              left: theme.spacing.sm,
              backgroundColor: theme.colors.panel,
              borderWidth: theme.pixel.border,
              borderColor: theme.colors.ink,
              paddingVertical: 5,
              paddingHorizontal: 8,
              zIndex: 5,
            }}
          >
            <HudPill label="시장 평균" value={pct(avg)} color={avg >= 0 ? theme.colors.up : theme.colors.down} />
            <HudPill label="김프" value={pct(usdtRate)} color={usdtRate >= 0 ? theme.colors.up : theme.colors.down} />
          </View>

          <GuideBlocks trackTop={trackTop} trackHeight={trackHeight} />
          <Weather mood={mood} kimp={kimp} size={{ width: sceneW, height: sceneH }} />

          {owned.map((coin, i) => (
            <Character
              key={coin.market}
              coin={coin}
              rate={rates[coin.market] || 0}
              index={i}
              count={count}
              sceneWidth={sceneW}
              trackTop={trackTop}
              trackHeight={trackHeight}
              size={size}
            />
          ))}

          {cat && <CatPicnic width={sceneW} railTop={groundTop + 8} sprite={mewSprite} onDone={() => setCat(false)} />}
          {whale && <BalloonWhale width={sceneW} onDone={() => setWhale(false)} />}
        </GardenScene>
      </View>
    </View>
  );
}
