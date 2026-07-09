import { View } from "react-native";
import theme from "../theme";

// 하락 코인 아래에 매달리는 추(케틀벨). 실 → 손잡이 고리 → 몸통 순서로 위에서
// 아래로 쌓아, 실 끝이 코인 스프라이트 바닥에 맞닿도록 배치한다.
export default function Weight({ size, stringLen = 14 }) {
  const bodyW = size;
  const bodyH = size * 0.85;
  const handleW = size * 0.5;
  const handleH = size * 0.32;

  return (
    <View style={{ alignItems: "center" }}>
      {/* 실 */}
      <View style={{ width: 2, height: stringLen, backgroundColor: theme.colors.ink }} />
      {/* 손잡이 고리 (아래가 뚫린 아치) */}
      <View
        style={{
          width: handleW,
          height: handleH,
          borderWidth: 2,
          borderColor: theme.colors.ink,
          borderBottomWidth: 0,
          borderTopLeftRadius: handleW / 2,
          borderTopRightRadius: handleW / 2,
          backgroundColor: "transparent",
          marginBottom: -2,
        }}
      />
      {/* 추 몸통 */}
      <View
        style={{
          width: bodyW,
          height: bodyH,
          borderRadius: 6,
          backgroundColor: theme.colors.text,
          borderWidth: 2,
          borderColor: theme.colors.ink,
          overflow: "hidden",
        }}
      >
        {/* 하이라이트 */}
        <View
          style={{
            position: "absolute",
            top: bodyH * 0.14,
            left: bodyW * 0.16,
            width: bodyW * 0.26,
            height: bodyH * 0.18,
            borderRadius: bodyW * 0.13,
            backgroundColor: "rgba(255,255,255,0.35)",
          }}
        />
      </View>
    </View>
  );
}
