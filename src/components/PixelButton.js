import { useState } from "react";
import { Pressable, Text } from "react-native";
import theme from "../theme";

// 눌리면 그림자가 사라지며 살짝 내려앉는 아케이드풍 픽셀 버튼.
export default function PixelButton({ title, onPress, color, textColor = "#fff", disabled, small, style }) {
  const [pressed, setPressed] = useState(false);
  const bg = disabled ? theme.colors.border : color || theme.colors.upbitBlue;
  const down = pressed && !disabled;
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[
        {
          backgroundColor: bg,
          borderWidth: theme.pixel.border,
          borderColor: theme.colors.ink,
          borderRadius: theme.pixel.radiusRound,
          paddingVertical: small ? 8 : 13,
          paddingHorizontal: small ? 14 : 16,
          alignItems: "center",
          justifyContent: "center",
          boxShadow: down ? "0px 0px 0px transparent" : `${theme.pixel.shadow}px ${theme.pixel.shadow}px 0px ${theme.colors.ink}`,
          transform: down ? [{ translateX: theme.pixel.shadow }, { translateY: theme.pixel.shadow }] : [],
        },
        style,
      ]}
    >
      <Text style={{ fontFamily: theme.font.pixel, color: textColor, fontSize: small ? theme.size.sm : theme.size.md, includeFontPadding: false }}>
        {title}
      </Text>
    </Pressable>
  );
}
