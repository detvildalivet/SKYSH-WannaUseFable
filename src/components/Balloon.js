import { View } from "react-native";
import theme from "../theme";

// 상승 코인 위에 매달리는 풍선. 몸통(달걀형+하이라이트) → 매듭 → 실 순서로 위에서
// 아래로 쌓아, 실 끝이 코인 스프라이트 꼭대기에 맞닿도록 배치한다.
// (Sun/Cloud/BalloonWhale와 동일한 View 조립 방식의 픽셀아트.)
export default function Balloon({ size, stringLen = 14, color = theme.colors.up }) {
  const bodyW = size;
  const bodyH = size * 1.2;
  const knot = Math.max(4, size * 0.18);

  return (
    <View style={{ alignItems: "center" }}>
      {/* 풍선 몸통 */}
      <View
        style={{
          width: bodyW,
          height: bodyH,
          borderRadius: bodyW / 2,
          backgroundColor: color,
          borderWidth: 2,
          borderColor: theme.colors.ink,
          overflow: "hidden",
        }}
      >
        {/* 하이라이트 */}
        <View
          style={{
            position: "absolute",
            top: bodyH * 0.16,
            left: bodyW * 0.2,
            width: bodyW * 0.32,
            height: bodyH * 0.22,
            borderRadius: bodyW * 0.16,
            backgroundColor: "rgba(255,255,255,0.75)",
          }}
        />
      </View>
      {/* 매듭 */}
      <View
        style={{
          width: knot,
          height: knot,
          borderRadius: knot / 2,
          backgroundColor: color,
          borderWidth: 1.5,
          borderColor: theme.colors.ink,
          marginTop: -1,
        }}
      />
      {/* 실 */}
      <View style={{ width: 2, height: stringLen, backgroundColor: theme.colors.ink }} />
    </View>
  );
}

// Character.js가 위치 계산에 쓰는 전체 높이(몸통+매듭+실).
export function balloonHeight(size, stringLen = 14) {
  const knot = Math.max(4, size * 0.18);
  return size * 1.2 + knot + stringLen;
}
