import { View, Text, Image, Pressable } from "react-native";
import { won, pct } from "../utils/format";
import theme from "../theme";
export default function CoinRow({ coin, price, rate, onBuy, onSell }) {
  const up = (Number(rate) || 0) >= 0;
  return (
    <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: theme.radius.md, padding: theme.spacing.md, marginBottom: theme.spacing.sm, borderWidth: 1, borderColor: theme.colors.border }}>
      <Image source={coin.sprite} style={{ width: 48, height: 48, marginRight: theme.spacing.md }} resizeMode="contain" />
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: theme.font.bold, color: theme.colors.text }}>{coin.name} <Text style={{ color: theme.colors.sub }}>{coin.nick}</Text></Text>
        <Text style={{ fontFamily: theme.font.regular, color: theme.colors.text }}>{won(price)} <Text style={{ color: up ? theme.colors.up : theme.colors.down }}>{pct(rate)}</Text></Text>
      </View>
      <Pressable onPress={onBuy} style={{ backgroundColor: theme.colors.up, borderRadius: theme.radius.sm, paddingVertical: 8, paddingHorizontal: 14, marginRight: 6 }}>
        <Text style={{ color: "#fff", fontFamily: theme.font.bold }}>매수</Text>
      </Pressable>
      <Pressable onPress={onSell} style={{ backgroundColor: theme.colors.down, borderRadius: theme.radius.sm, paddingVertical: 8, paddingHorizontal: 14 }}>
        <Text style={{ color: "#fff", fontFamily: theme.font.bold }}>매도</Text>
      </Pressable>
    </View>
  );
}
