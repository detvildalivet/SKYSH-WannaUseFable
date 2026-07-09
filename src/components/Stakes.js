import { View } from "react-native";
import { laneX } from "../utils/market";

const POLE_W = 2;
const POLE_COLOR = "rgba(200,155,99,0.35)"; // theme.colors.pole(#C89B63)의 반투명 버전 — 존재감을 낮춘 가이드용

// 보유 코인 레인마다 흙에 박힌 정원 말뚝을 그려, 코인이 허공에 떠 있지 않고
// 자기 말뚝을 오르내리는 것처럼 보이게 한다. Character보다 먼저(아래 레이어) 렌더.
// 너무 도드라지지 않도록 얇고 반투명하게 처리.
export default function Stakes({ count, sceneWidth, size, trackTop, groundTop }) {
  if (count <= 0) return null;
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = laneX(i, count, sceneWidth, size) + size / 2 - POLE_W / 2;
        return (
          <View
            key={i}
            pointerEvents="none"
            style={{
              position: "absolute",
              left: x,
              top: trackTop,
              width: POLE_W,
              height: Math.max(0, groundTop - trackTop),
              backgroundColor: POLE_COLOR,
              zIndex: 1,
            }}
          />
        );
      })}
    </>
  );
}
