import { View, Text, Image, Pressable } from "react-native";
import { pct } from "../utils/format";
import theme from "../theme";

// 정원 화면 하단 코인 그리드용 카드: 스프라이트 + 이름/코드 + 변동률(보유 시) 또는 "미보유".
// 탭하면 상세 팝업(CoinInfoModal)을 연다 — 배경 씬의 코인을 탭했을 때와 동일한 팝업.
export default function MarketCard({ coin, rate, held, onPress }) {
  const up = (Number(rate) || 0) >= 0;

  return (
    <Pressable
      onPress={onPress}
      style={{
        width: "48%",
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: theme.colors.card,
        borderWidth: theme.pixel.border,
        borderColor: theme.colors.ink,
        borderRadius: theme.pixel.radiusRound,
        padding: theme.spacing.sm,
        marginBottom: theme.spacing.sm,
      }}
    >
      <Image source={coin.sprite} style={{ width: 32, height: 32, marginRight: theme.spacing.sm }} resizeMode="contain" />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text numberOfLines={1} style={{ fontFamily: theme.font.pixel, fontSize: theme.size.xs, color: theme.colors.text, includeFontPadding: false }}>
          {coin.name}
        </Text>
        <Text numberOfLines={1} style={{ fontFamily: theme.font.pixel, fontSize: 10, color: theme.colors.sub, marginTop: 2, includeFontPadding: false }}>
          {coin.nick}
        </Text>
      </View>
      {held ? (
        <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.xs, color: up ? theme.colors.up : theme.colors.down, includeFontPadding: false }}>
          {pct(rate)}
        </Text>
      ) : (
        <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.xs, color: theme.colors.sub, includeFontPadding: false }}>
          미보유
        </Text>
      )}
    </Pressable>
  );
}
