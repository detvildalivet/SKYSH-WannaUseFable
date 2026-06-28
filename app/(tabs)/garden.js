import { useEffect, useState } from "react";
import { View, useWindowDimensions } from "react-native";
import { useTicker } from "../../src/hooks/useTicker";
import { useWallet } from "../../src/context/WalletContext";
import { COINS, ALL_MARKETS } from "../../src/data/coins";
import { marketMood, kimchiSign } from "../../src/utils/market";
import GardenScene from "../../src/components/GardenScene";
import Weather from "../../src/components/Weather";
import GuideBlocks from "../../src/components/GuideBlocks";
import Character from "../../src/components/Character";
import CatPicnic from "../../src/components/CatPicnic";
import BalloonWhale from "../../src/components/BalloonWhale";
import theme from "../../src/theme";

export default function Garden() {
  const { width } = useWindowDimensions();
  const { prices, rates } = useTicker(ALL_MARKETS);
  const { wallet, lastEvent } = useWallet();
  const [eventVisible, setEventVisible] = useState(false);

  useEffect(() => {
    if (!lastEvent) return;
    setEventVisible(true);
  }, [lastEvent]);

  const sceneW = width - theme.spacing.md * 2;
  const sceneH = 420;
  const railH = 28;
  const railTop = sceneH - railH;

  const owned = COINS.filter(
    (c) =>
      wallet?.holdings[c.market] &&
      Number(wallet.holdings[c.market].qty) > 0
  );
  const mood = marketMood(COINS.map((c) => rates[c.market] || 0));
  const kimp = kimchiSign(rates["KRW-USDT"] || 0);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.sky,
        padding: theme.spacing.md,
      }}
    >
      <View style={{ width: sceneW }}>
        <GardenScene height={sceneH} mood={mood}>
          <GuideBlocks />
          <Weather mood={mood} kimp={kimp} size={{ width: sceneW, height: sceneH }} />
          {owned.map((coin) => (
            <Character
              key={coin.market}
              coin={coin}
              rate={rates[coin.market] || 0}
              trackWidth={sceneW}
              railTop={railTop}
            />
          ))}
          {lastEvent?.type === "small" && (
            <CatPicnic
              visible={eventVisible}
              railTop={railTop}
              sceneW={sceneW}
              onDone={() => setEventVisible(false)}
            />
          )}
          {lastEvent?.type === "whale" && (
            <BalloonWhale
              visible={eventVisible}
              event={lastEvent}
              sceneW={sceneW}
              sceneH={sceneH}
            />
          )}
        </GardenScene>
      </View>
    </View>
  );
}
