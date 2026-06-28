import { Pressable, Text } from "react-native";
import theme from "../theme";

export default function PrimaryButton({ title, onPress, disabled, color }) {
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      style={{
        backgroundColor: disabled ? theme.colors.border : (color || theme.colors.upbitBlue),
        padding: theme.spacing.md,
        borderRadius: theme.radius.md,
        alignItems: "center",
      }}
    >
      <Text style={{ color: "#fff", fontFamily: theme.font.bold, fontSize: 16 }}>{title}</Text>
    </Pressable>
  );
}
