import { View } from "react-native";
import BackgroundClouds from "./BackgroundClouds";
import theme from "../theme";

// 세로 레일 씬: 온통 하늘, 코인이 등락률에 따라 위/아래로 이동. 픽셀 프레임.
export default function GardenScene({ height, mood, children }) {
  const skyBg = mood === "cloudy" ? theme.colors.skyDark : theme.colors.sky;

  return (
    <View
      style={{
        height,
        borderWidth: theme.pixel.border,
        borderColor: theme.colors.ink,
        borderRadius: theme.pixel.radiusRound,
        overflow: "hidden",
        backgroundColor: skyBg,
        boxShadow: `${theme.pixel.shadow}px ${theme.pixel.shadow}px 0px ${theme.colors.ink}`,
      }}
    >
      <BackgroundClouds />
      {children}
    </View>
  );
}
