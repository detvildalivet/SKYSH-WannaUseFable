import { View, Text, Image, Pressable } from "react-native";
import { coinPrice, pct } from "../utils/format";
import PixelFrame from "./PixelFrame";
import PixelButton from "./PixelButton";
import MarqueeText from "./MarqueeText";
import theme from "../theme";

export default function CoinRow({ coin, price, rate, onBuy, onSell, onInfo }) {
  const up = (Number(rate) || 0) >= 0;
  return (
    <PixelFrame style={{ flexDirection: "row", alignItems: "center", padding: theme.spacing.md, marginBottom: theme.spacing.md }}>
      <Pressable onPress={onInfo} style={{ flex: 1, flexDirection: "row", alignItems: "center", minWidth: 0 }}>
        <Image source={coin.sprite} style={{ width: 48, height: 48, marginRight: theme.spacing.md }} resizeMode="contain" />
        <View style={{ flex: 1, minWidth: 0, marginRight: theme.spacing.sm }}>
          <View style={{ flexDirection: "row", alignItems: "baseline" }}>
            <MarqueeText
              text={coin.name}
              style={{ flexShrink: 1 }}
              textStyle={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.text, includeFontPadding: false }}
            />
            <Text numberOfLines={1} style={{ fontFamily: theme.font.pixel, fontSize: theme.size.xs, color: theme.colors.sub, marginLeft: 6, includeFontPadding: false }}>{coin.nick}</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "baseline", marginTop: 3 }}>
            <Text numberOfLines={1} style={{ flexShrink: 1, fontFamily: theme.font.regular, color: theme.colors.text }}>{coinPrice(price)}</Text>
            <Text numberOfLines={1} style={{ fontFamily: theme.font.pixel, fontSize: theme.size.xs, color: up ? theme.colors.up : theme.colors.down, marginLeft: 6, includeFontPadding: false }}>{pct(rate)}</Text>
          </View>
        </View>
      </Pressable>
      <PixelButton title="매수" onPress={onBuy} color={theme.colors.up} small style={{ marginRight: 8 }} />
      <PixelButton title="매도" onPress={onSell} color={theme.colors.down} small />
    </PixelFrame>
  );
}
