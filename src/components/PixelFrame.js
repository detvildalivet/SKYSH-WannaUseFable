import { View } from "react-native";
import theme from "../theme";

// 픽셀 게임풍 하드 테두리 + 각진 오프셋 그림자 카드/패널.
export default function PixelFrame({ children, style, color, offset = theme.pixel.shadow }) {
  return (
    <View
      style={[
        {
          backgroundColor: color || theme.colors.card,
          borderWidth: theme.pixel.border,
          borderColor: theme.colors.ink,
          borderRadius: theme.pixel.radiusRound,
          boxShadow: `${offset}px ${offset}px 0px ${theme.colors.ink}`,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
