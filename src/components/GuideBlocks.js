import { View, Text } from "react-native";
import theme from "../theme";

function Marker({ text, color, pos }) {
  return (
    <View
      style={{
        position: "absolute",
        right: theme.spacing.sm,
        [pos]: theme.spacing.sm,
        backgroundColor: theme.colors.panel,
        borderWidth: theme.pixel.border,
        borderColor: theme.colors.ink,
        paddingVertical: 4,
        paddingHorizontal: 8,
        zIndex: 5,
      }}
    >
      <Text style={{ fontFamily: theme.font.pixel, fontSize: 11, color, includeFontPadding: false }}>{text}</Text>
    </View>
  );
}

// 세로 레일 방향 안내: 위=상승, 아래=하락, 가운데=0% 기준선.
export default function GuideBlocks({ trackTop, trackHeight }) {
  const baselineY = trackTop + trackHeight / 2;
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
          backgroundColor: theme.colors.panel,
          borderWidth: 2,
          borderColor: theme.colors.ink,
          paddingHorizontal: 5,
          paddingVertical: 1,
          zIndex: 5,
        }}
      >
        <Text style={{ fontFamily: theme.font.pixel, fontSize: 9, color: theme.colors.text, includeFontPadding: false }}>0%</Text>
      </View>
    </>
  );
}
