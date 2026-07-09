import { View, Text } from "react-native";
import { charY } from "../utils/market";
import { pct } from "../utils/format";
import theme from "../theme";

function Marker({ text, color, pos }) {
  return (
    <View
      style={{
        position: "absolute",
        right: theme.spacing.sm,
        [pos]: theme.spacing.sm,
        backgroundColor: theme.colors.chrome,
        borderWidth: theme.pixel.border,
        borderColor: theme.colors.ink,
        borderRadius: theme.pixel.radiusRound,
        paddingVertical: 4,
        paddingHorizontal: 8,
        zIndex: 5,
      }}
    >
      <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color, includeFontPadding: false }}>{text}</Text>
    </View>
  );
}

// 0% 기준선보다 존재감을 낮춘 ±a% 안내선. y는 charY(±maxAbs, ...)로 계산해
// Character의 실제 극단 위치(스프라이트 중심)와 정확히 겹치도록 맞춘다.
function RangeLine({ y, text }) {
  return (
    <>
      <View
        pointerEvents="none"
        style={{ position: "absolute", left: 0, right: 0, top: y, height: 1, backgroundColor: "rgba(43,43,43,0.15)", zIndex: 1 }}
      />
      <View
        style={{
          position: "absolute",
          left: theme.spacing.sm,
          top: y - 9,
          backgroundColor: "rgba(255,255,255,0.75)",
          borderWidth: 1,
          borderColor: "rgba(43,43,43,0.35)",
          borderRadius: theme.pixel.radiusRound,
          paddingHorizontal: 4,
          paddingVertical: 0.5,
          zIndex: 1,
        }}
      >
        <Text style={{ fontFamily: theme.font.pixel, fontSize: 9, color: "rgba(43,43,43,0.6)", includeFontPadding: false }}>{text}</Text>
      </View>
    </>
  );
}

// 세로 레일 방향 안내: 위=상승, 아래=하락, baseline 비율 지점=0% 기준선.
// maxAbs/size/pad가 주어지면 Character와 동일한 스케일로 ±a%(보유 코인 중 최대 변동폭) 안내선도 그린다.
export default function GuideBlocks({ trackTop, trackHeight, baseline = 0.5, maxAbs, size = 0, pad = 0 }) {
  const baselineY = trackTop + trackHeight * baseline;
  const hasRange = maxAbs > 0;
  const topLineY = hasRange ? trackTop + charY(maxAbs, trackHeight, 0, pad, maxAbs, baseline) + size / 2 : null;
  const bottomLineY = hasRange ? trackTop + charY(-maxAbs, trackHeight, 0, pad, maxAbs, baseline) + size / 2 : null;

  return (
    <>
      <Marker text="▲ 상승" color={theme.colors.up} pos="top" />
      <Marker text="▼ 하락" color={theme.colors.down} pos="bottom" />
      <View
        pointerEvents="none"
        style={{ position: "absolute", left: 0, right: 0, top: baselineY, height: 2, backgroundColor: "rgba(43,43,43,0.28)", zIndex: 2 }}
      />
      <View
        style={{
          position: "absolute",
          left: theme.spacing.sm,
          top: baselineY - 11,
          backgroundColor: "rgba(255,255,255,0.7)", // 반투명 — 코인과 겹쳐도 둘 다 비쳐 보이게
          borderWidth: 2,
          borderColor: theme.colors.ink,
          borderRadius: theme.pixel.radiusRound,
          paddingHorizontal: 5,
          paddingVertical: 1,
          zIndex: 4,
        }}
      >
        <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.xs, color: theme.colors.text, includeFontPadding: false }}>0%</Text>
      </View>

      {hasRange && (
        <>
          <RangeLine y={topLineY} text={pct(maxAbs)} />
          <RangeLine y={bottomLineY} text={pct(-maxAbs)} />
        </>
      )}
    </>
  );
}
