import { View, Text, Image } from "react-native";
import { coinPrice, pct } from "../utils/format";
import PixelFrame from "./PixelFrame";
import PixelButton from "./PixelButton";
import theme from "../theme";

export default function CoinRow({ coin, price, rate, onBuy, onSell }) {
  const up = (Number(rate) || 0) >= 0;
  return (
    <PixelFrame style={{ flexDirection: "row", alignItems: "center", padding: theme.spacing.md, marginBottom: theme.spacing.md }}>
      <Image source={coin.sprite} style={{ width: 48, height: 48, marginRight: theme.spacing.md }} resizeMode="contain" />
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: "row", alignItems: "baseline" }}>
          <Text style={{ fontFamily: theme.font.pixel, fontSize: 13, color: theme.colors.text, includeFontPadding: false }}>{coin.name}</Text>
          <Text style={{ fontFamily: theme.font.pixel, fontSize: 11, color: theme.colors.sub, marginLeft: 6, includeFontPadding: false }}>{coin.nick}</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "baseline", marginTop: 3 }}>
          <Text style={{ fontFamily: theme.font.regular, color: theme.colors.text }}>{coinPrice(price)}</Text>
          <Text style={{ fontFamily: theme.font.pixel, fontSize: 11, color: up ? theme.colors.up : theme.colors.down, marginLeft: 6, includeFontPadding: false }}>{pct(rate)}</Text>
        </View>
      </View>
      <PixelButton title="매수" onPress={onBuy} color={theme.colors.up} small style={{ marginRight: 8 }} />
      <PixelButton title="매도" onPress={onSell} color={theme.colors.down} small />
    </PixelFrame>
  );
}
