import { useEffect, useRef } from "react";
import { Animated, Image, Pressable, View } from "react-native";
import { charY, laneX } from "../utils/market";
import Balloon, { balloonHeight } from "./Balloon";
import Weight from "./Weight";

const DEFAULT_MAX_ABS = 0.05; // maxAbs 미지정 시 폴백(±5%)
const ATTACH_THRESHOLD = 0.0005; // 0.05% 이상 변동이면 풍선/추 표시

// 세로 레일: 코인마다 고정 레인(x) 위에서 등락률만큼 위/아래(y)로 이동.
// 레인/크기 계산이 겹침을 구조적으로 막으므로 여기선 배치만 담당.
// maxAbs: 트랙의 세로 스케일(± maxAbs%가 트랙 끝) — 가든 화면에서 보유 코인 중 최대 변동폭으로
// 동적으로 넘어와 GuideBlocks의 ±a% 안내선과 정확히 일치한다.
export default function Character({
  coin, rate, index, count, sceneWidth, trackTop, trackHeight, size, pad = 18, baseline = 0.5,
  maxAbs = DEFAULT_MAX_ABS, onPress,
}) {
  const x = laneX(index, count, sceneWidth, size);
  const target = charY(rate, trackHeight, size, pad, maxAbs, baseline);
  const ty = useRef(new Animated.Value(target)).current;
  const bob = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(ty, { toValue: target, duration: 800, useNativeDriver: true }).start();
  }, [target]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: -4, duration: 900, useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  const r = Number(rate) || 0;

  // 오를수록 풍선이, 내릴수록 추가 커짐 (등락 폭을 시각적으로 과장).
  const norm = Math.min(1, Math.abs(r) / maxAbs);
  const showBalloon = r > ATTACH_THRESHOLD;
  const showWeight = r < -ATTACH_THRESHOLD;
  const attachSize = 16 + norm * 22;
  const stringLen = 14;
  // 정사각 박스보다 가로가 긴 스프라이트는 resizeMode="contain"으로 인해 위/아래에 레터박스
  // (투명 여백)가 생긴다. 그만큼 풍선/추를 캐릭터 쪽으로 당겨 문자열이 끊어져 보이지 않게 한다.
  const topGap = size * (coin.topGapRatio || 0);

  return (
    <Animated.View
      style={{
        position: "absolute",
        left: x,
        top: trackTop,
        width: size,
        height: size,
        transform: [{ translateY: Animated.add(ty, bob) }],
        zIndex: 3,
      }}
    >
      {showBalloon && (
        <View style={{ position: "absolute", top: -balloonHeight(attachSize, stringLen) + topGap, left: size / 2 - attachSize / 2 }}>
          <Balloon size={attachSize} stringLen={stringLen} color={coin.balloonColor} />
        </View>
      )}

      {showWeight && (
        <View style={{ position: "absolute", top: size - topGap, left: size / 2 - attachSize / 2 }}>
          <Weight size={attachSize} stringLen={stringLen} />
        </View>
      )}

      <Pressable onPress={onPress} hitSlop={8}>
        <Image source={coin.sprite} style={{ width: size, height: size }} resizeMode="contain" />
      </Pressable>
    </Animated.View>
  );
}
