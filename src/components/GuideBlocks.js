import { View, Text } from "react-native";
import theme from "../theme";

function Block({ text, side }) {
  return (
    <View
      style={{
        position: "absolute",
        top: theme.spacing.md,
        [side]: theme.spacing.md,
        backgroundColor: "rgba(255,255,255,0.9)",
        borderRadius: theme.radius.sm,
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: side === "left" ? theme.colors.down : theme.colors.up,
        zIndex: 5,
      }}
    >
      <Text
        style={{
          fontFamily: theme.font.bold,
          color: side === "left" ? theme.colors.down : theme.colors.up,
        }}
      >
        {text}
      </Text>
    </View>
  );
}

export default function GuideBlocks() {
  return (
    <>
      <Block text="[← 하락]" side="left" />
      <Block text="[상승 →]" side="right" />
    </>
  );
}
