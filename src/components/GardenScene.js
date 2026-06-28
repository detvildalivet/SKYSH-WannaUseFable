import { View } from "react-native";
import theme from "../theme";

const railH = 28;

export default function GardenScene({ height, mood, children }) {
  const grassBg =
    mood === "cloudy" ? theme.colors.grassDark : theme.colors.grass;
  const skyBg = mood === "cloudy" ? theme.colors.skyDark : theme.colors.sky;

  return (
    <View
      style={{
        height,
        borderRadius: theme.radius.lg,
        overflow: "hidden",
        backgroundColor: skyBg,
      }}
    >
      {/* 잔디 */}
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: railH,
          height: height * 0.32,
          backgroundColor: grassBg,
        }}
      />
      {/* 레일 */}
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: railH,
          backgroundColor: theme.colors.rail,
        }}
      />
      {/* 레일 그림자 */}
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: railH - 3,
          height: 3,
          backgroundColor: theme.colors.railDark,
        }}
      />
      {children}
    </View>
  );
}
