import { ScrollView, View, Text } from "react-native";
import { useTicker } from "../../src/hooks/useTicker";
import { useWallet } from "../../src/context/WalletContext";
import { totalAssets, limitUsage, holdingRatios } from "../../src/utils/wallet";
import { ALL_MARKETS } from "../../src/data/coins";
import { won } from "../../src/utils/format";
import RatioBar from "../../src/components/RatioBar";
import theme from "../../src/theme";

const PALETTE = ["#E03E3E", "#1565C0", "#7BBF53", "#D97706", "#093687", "#8B5CF6", "#999999"];

function Card({ children }) {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: theme.radius.lg,
        padding: theme.spacing.lg,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
      }}
    >
      {children}
    </View>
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
      style={{ backgroundColor: theme.colors.sky }}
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
          <Text style={{ fontFamily: theme.font.bold, color: theme.colors.sub }}>투자 한도</Text>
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
          <Text style={{ fontFamily: theme.font.regular, color: theme.colors.sub }}>
            한도 사용률
          </Text>
          <Text style={{ fontFamily: theme.font.bold, color: theme.colors.upbitBlue }}>
            {Math.round(usage * 100)}%
          </Text>
        </View>
        <RatioBar ratio={usage} />
      </Card>

      {/* 블록 ②: 가용현금(위 작게, sub 색) + 총자산(아래 볼드 large) — 한 카드에 통합 */}
      <Card>
        <Text
          style={{
            fontFamily: theme.font.regular,
            color: theme.colors.sub,
            fontSize: 13,
          }}
        >
          가용현금{"  "}
          {won(wallet.cashKRW)}
        </Text>
        <Text
          style={{
            fontFamily: theme.font.bold,
            color: theme.colors.text,
            fontSize: 26,
            marginTop: 4,
          }}
        >
          총 자산{"  "}
          {won(total)}
        </Text>
      </Card>

      {/* 블록 ③: 보유 비중 */}
      <Card>
        <Text
          style={{
            fontFamily: theme.font.bold,
            color: theme.colors.text,
            marginBottom: theme.spacing.md,
          }}
        >
          보유 비중
        </Text>
        <View
          style={{
            flexDirection: "row",
            height: 16,
            borderRadius: 8,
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
            <Text style={{ fontFamily: theme.font.regular, color: theme.colors.text }}>
              <Text style={{ color: PALETTE[i % PALETTE.length], fontFamily: theme.font.bold }}>
                {"■ "}
              </Text>
              {r.label}
            </Text>
            <Text style={{ fontFamily: theme.font.regular, color: theme.colors.sub }}>
              {Math.round(r.ratio * 100)}%
            </Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}
