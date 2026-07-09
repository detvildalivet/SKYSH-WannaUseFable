import { ScrollView, View, Text } from "react-native";
import { useTicker } from "../../src/hooks/useTicker";
import { useWallet } from "../../src/context/WalletContext";
import { totalAssets, limitUsage, holdingRatios } from "../../src/utils/wallet";
import { ALL_MARKETS } from "../../src/data/coins";
import { won } from "../../src/utils/format";
import RatioBar from "../../src/components/RatioBar";
import PixelFrame from "../../src/components/PixelFrame";
import theme from "../../src/theme";

const PALETTE = ["#E03E3E", "#1565C0", "#7BBF53", "#D97706", "#093687", "#8B5CF6", "#999999"];

// 소액 보유(<1%)가 정수 반올림으로 0%에 묻혀 "현금 100%"처럼 보이는 문제를 막기 위해
// 소수 첫째 자리까지 표시하고, 그래도 0.0%가 되는 극소 보유는 "<0.1%"로 표기한다.
function fmtRatio(ratio) {
  const pct = ratio * 100;
  if (ratio > 0 && pct < 0.1) return "<0.1%";
  return pct.toFixed(1) + "%";
}

function Card({ children }) {
  return (
    <PixelFrame style={{ padding: theme.spacing.lg, marginBottom: theme.spacing.md }}>
      {children}
    </PixelFrame>
  );
}

export default function Assets() {
  const { prices } = useTicker(ALL_MARKETS);
  const { wallet } = useWallet();
  if (!wallet) return null;

  const total = totalAssets(wallet, prices);
  const usage = limitUsage(wallet);
  const ratios = holdingRatios(wallet, prices);

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.base }}
      contentContainerStyle={{ padding: theme.spacing.md }}
    >
      {/* 블록 ①: 투자 한도 + 한도 사용률 */}
      <Card>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: theme.spacing.md,
          }}
        >
          <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.sub, includeFontPadding: false }}>투자 한도</Text>
          <Text style={{ fontFamily: theme.font.bold, color: theme.colors.text }}>
            {won(wallet.initialLimit)}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.sub, includeFontPadding: false }}>
            한도 사용률
          </Text>
          <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.upbitBlue, includeFontPadding: false }}>
            {Math.round(usage * 100)}%
          </Text>
        </View>
        <RatioBar ratio={usage} />
      </Card>

      {/* 블록 ②: 가용현금(위 작게, sub 색) + 총자산(아래 볼드 large) — 한 카드에 통합 */}
      <Card>
        <Text style={{ color: theme.colors.sub, fontSize: theme.size.sm }}>
          <Text style={{ fontFamily: theme.font.pixel, includeFontPadding: false }}>가용현금  </Text>
          <Text style={{ fontFamily: theme.font.regular }}>{won(wallet.cashKRW)}</Text>
        </Text>
        <Text style={{ marginTop: 4 }}>
          <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.md, color: theme.colors.sub, includeFontPadding: false }}>총 자산  </Text>
          <Text style={{ fontFamily: theme.font.bold, fontSize: 26, color: theme.colors.text }}>{won(total)}</Text>
        </Text>
      </Card>

      {/* 블록 ③: 보유 비중 */}
      <Card>
        <Text
          style={{
            fontFamily: theme.font.pixel,
            fontSize: theme.size.md,
            color: theme.colors.text,
            marginBottom: theme.spacing.md,
            includeFontPadding: false,
          }}
        >
          보유 비중
        </Text>
        <View
          style={{
            flexDirection: "row",
            height: 18,
            borderWidth: 2,
            borderColor: theme.colors.ink,
            borderRadius: theme.pixel.radiusRound,
            overflow: "hidden",
            marginBottom: theme.spacing.md,
          }}
        >
          {ratios.map((r, i) => (
            <View
              key={r.key}
              style={{
                flex: Math.max(0.0001, r.ratio),
                backgroundColor: PALETTE[i % PALETTE.length],
              }}
            />
          ))}
        </View>
        {ratios.map((r, i) => (
          <View
            key={r.key}
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.text, includeFontPadding: false }}>
              <Text style={{ color: PALETTE[i % PALETTE.length] }}>{"■ "}</Text>
              {r.label}
            </Text>
            <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.sub, includeFontPadding: false }}>
              {fmtRatio(r.ratio)}
            </Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}
