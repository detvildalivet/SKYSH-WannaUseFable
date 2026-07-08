import { View } from "react-native";
import theme from "../theme";

// 세로 레일 씬: 위=하늘(상승), 아래=흙/잔디 땅(하락). 픽셀 프레임.
export default function GardenScene({ height, mood, groundH, children }) {
  const grassBg = mood === "cloudy" ? theme.colors.grassDark : theme.colors.grass;
  const skyBg = mood === "cloudy" ? theme.colors.skyDark : theme.colors.sky;

  return (
    <View
      style={{
        height,
        borderWidth: theme.pixel.border,
        borderColor: theme.colors.ink,
        borderRadius: theme.pixel.radius,
        overflow: "hidden",
        backgroundColor: skyBg,
        boxShadow: `${theme.pixel.shadow}px ${theme.pixel.shadow}px 0px ${theme.colors.ink}`,
      }}
    >
      {/* 흙 */}
      <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: groundH, backgroundColor: theme.colors.rail }} />
      {/* 흙 결(어두운 줄) */}
      <View style={{ position: "absolute", left: 0, right: 0, bottom: Math.round(groundH * 0.45), height: 3, backgroundColor: theme.colors.railDark }} />
      {/* 잔디 윗면 */}
      <View style={{ position: "absolute", left: 0, right: 0, bottom: groundH - 8, height: 16, backgroundColor: grassBg }} />
      <View style={{ position: "absolute", left: 0, right: 0, bottom: groundH + 6, height: 3, backgroundColor: theme.colors.grassDark }} />
      {children}
    </View>
  );
}
