import { useEffect, useRef, useState } from "react";
import { ScrollView, View, Text, Pressable, useWindowDimensions } from "react-native";
import { useTicker } from "../../src/hooks/useTicker";
import { useWallet } from "../../src/context/WalletContext";
import { holdingRate } from "../../src/utils/wallet";
import { COINS, ALL_MARKETS } from "../../src/data/coins";
import { marketMood, marketAvg, kimchiSign, spriteSize } from "../../src/utils/market";
import { pct } from "../../src/utils/format";
import GardenScene from "../../src/components/GardenScene";
import Weather from "../../src/components/Weather";
import GuideBlocks from "../../src/components/GuideBlocks";
import Stakes from "../../src/components/Stakes";
import Character from "../../src/components/Character";
import CatPicnic from "../../src/components/CatPicnic";
import BalloonWhale from "../../src/components/BalloonWhale";
import MarketCard from "../../src/components/MarketCard";
import CoinInfoModal from "../../src/components/CoinInfoModal";
import ThinkingTooltip from "../../src/components/ThinkingTooltip";
import { GLOSSARY } from "../../src/data/glossary";
import theme from "../../src/theme";

const mewSprite = COINS.find((c) => c.market === "KRW-MEW").sprite;
const kimpEntry = GLOSSARY.find((g) => g.term === "김프");
// 0% 기준선의 세로 위치 비율(0=맨 위, 1=맨 아래). 가운데로 복귀.
const BASELINE = 0.5;
// 등락 스케일 바닥값 — 보유 코인이 전부 보합이어도 ±a% 안내선이 0으로 붕괴하지 않게 한다.
const MIN_MAX_ABS = 0.005;
// Character/GuideBlocks가 함께 쓰는 세로 여백. 두 파일에 각각 하드코딩하면 어긋날 수 있어 한 곳에서 관리.
const RAIL_PAD = 18;

function HudPill({ label, value, color, onPress }) {
  const Wrapper = onPress ? Pressable : View;
  return (
    <Wrapper onPress={onPress} style={{ flexDirection: "row", alignItems: "center" }}>
      <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.xs, color: theme.colors.sub, includeFontPadding: false }}>{label} </Text>
      <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color, includeFontPadding: false }}>{value}</Text>
    </Wrapper>
  );
}

export default function Garden() {
  const { width, height } = useWindowDimensions();
  const { prices, rates, tickers } = useTicker(ALL_MARKETS);
  const { wallet, lastEvent, clearEvent } = useWallet();
  const [cat, setCat] = useState(false);
  const [catKey, setCatKey] = useState(0);
  const [whale, setWhale] = useState(false);
  const [detailCoin, setDetailCoin] = useState(null);
  const [showKimpInfo, setShowKimpInfo] = useState(false);
  const catTimer = useRef(null);

  useEffect(() => {
    if (!lastEvent) return;
    if (lastEvent.type === "small") {
      setCat(true);
      setCatKey((k) => k + 1); // 매 트리거마다 CatPicnic을 새로 마운트해 애니메이션을 리셋
      if (catTimer.current) clearTimeout(catTimer.current);
      // CatPicnic 자체 애니메이션(onDone)과 별개로, 어떤 경우든 확실히 사라지도록 하는 안전장치
      catTimer.current = setTimeout(() => setCat(false), 4600);
    }
    if (lastEvent.type === "whale") setWhale(true);
    clearEvent();
  }, [lastEvent]);

  useEffect(() => () => { if (catTimer.current) clearTimeout(catTimer.current); }, []);

  // 페이지가 스크롤 가능해졌으므로 헤더/탭바 높이에 딱 맞출 필요 없이 화면 비율로 적당히 잡는다.
  const sceneW = width - theme.spacing.md * 2;
  const sceneH = Math.min(560, Math.max(380, height * 0.5));
  const trackTop = 64;
  const trackHeight = sceneH - trackTop - 6;

  const owned = COINS.filter(
    (c) => wallet?.holdings[c.market] && Number(wallet.holdings[c.market].qty) > 0
  );
  const count = owned.length;
  const size = spriteSize(sceneW, count);
  // 정원의 0% 기준선은 "내 매수가 대비 본전"을 뜻한다. Upbit의 signed_change_rate는
  // 전일 종가 대비 시장 전체 등락률이라 매수 시점과 무관하므로, 레일 위치는 보유 코인의
  // 평단가(avgBuy) 대비 현재가로 계산한 개인 손익률을 사용한다.
  const heldRates = {};
  for (const c of owned) {
    heldRates[c.market] = holdingRate(wallet.holdings[c.market].avgBuy, prices[c.market]);
  }
  // 보유 코인 중 최대 변동폭 — 트랙 스케일과 ±a% 안내선이 여기에 함께 맞춰진다.
  const maxAbs = Math.max(MIN_MAX_ABS, ...owned.map((c) => Math.abs(heldRates[c.market] || 0)));

  const avg = marketAvg(COINS.map((c) => rates[c.market] || 0));
  const mood = marketMood(COINS.map((c) => rates[c.market] || 0));
  const usdtRate = rates["KRW-USDT"] || 0;
  const kimp = kimchiSign(usdtRate);

  return (
    <ScrollView style={{ backgroundColor: theme.colors.base }} contentContainerStyle={{ padding: theme.spacing.md }}>
      <View style={{ width: sceneW }}>
        <GardenScene height={sceneH} mood={mood}>
          <GuideBlocks
            trackTop={trackTop}
            trackHeight={trackHeight}
            baseline={BASELINE}
            maxAbs={maxAbs}
            size={size}
            pad={RAIL_PAD}
          />
          <Weather mood={mood} kimp={kimp} size={{ width: sceneW, height: sceneH }} />

          <Stakes count={count} sceneWidth={sceneW} size={size} trackTop={0} groundTop={sceneH} />

          {owned.map((coin, i) => (
            <Character
              key={coin.market}
              coin={coin}
              rate={heldRates[coin.market] || 0}
              index={i}
              count={count}
              sceneWidth={sceneW}
              trackTop={trackTop}
              trackHeight={trackHeight}
              size={size}
              baseline={BASELINE}
              maxAbs={maxAbs}
              pad={RAIL_PAD}
              onPress={() => setDetailCoin(coin)}
            />
          ))}

          {cat && <CatPicnic key={catKey} width={sceneW} railTop={sceneH - 40} sprite={mewSprite} onDone={() => setCat(false)} />}
          {whale && <BalloonWhale width={sceneW} onDone={() => setWhale(false)} />}
        </GardenScene>
      </View>

      {/* 시장 평균 · 김프 — 박스 없이 표시. 김프는 눌러서 용어 설명(상점 코인 용어 재사용) */}
      <View style={{ flexDirection: "row", marginTop: theme.spacing.sm, gap: theme.spacing.lg }}>
        <HudPill label="시장 평균" value={pct(avg)} color={avg >= 0 ? theme.colors.up : theme.colors.down} />
        <HudPill label="김프" value={pct(usdtRate)} color={usdtRate >= 0 ? theme.colors.up : theme.colors.down} onPress={() => setShowKimpInfo(true)} />
      </View>

      <ThinkingTooltip
        visible={showKimpInfo}
        term={kimpEntry?.term}
        desc={kimpEntry?.desc}
        onClose={() => setShowKimpInfo(false)}
      />

      {/* 코인 정보 그리드 */}
      <Text
        style={{
          fontFamily: theme.font.pixel,
          fontSize: theme.size.sm,
          color: theme.colors.sub,
          marginTop: theme.spacing.lg,
          marginBottom: theme.spacing.sm,
          includeFontPadding: false,
        }}
      >
        코인 정보
      </Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
        {owned.map((coin) => (
          <MarketCard
            key={coin.market}
            coin={coin}
            rate={heldRates[coin.market] || 0}
            qty={wallet.holdings[coin.market].qty}
            onPress={() => setDetailCoin(coin)}
          />
        ))}
      </View>

      <CoinInfoModal
        visible={!!detailCoin}
        coin={detailCoin}
        ticker={detailCoin ? tickers[detailCoin.market] : null}
        holding={detailCoin ? wallet?.holdings[detailCoin.market] : null}
        onClose={() => setDetailCoin(null)}
      />
    </ScrollView>
  );
}
