import { useEffect, useRef } from "react";
import { Animated, Image, Text, View } from "react-native";
import { charY, laneX } from "../utils/market";
import { pct } from "../utils/format";
import theme from "../theme";

// 세로 레일: 코인마다 고정 레인(x) 위에서 등락률만큼 위/아래(y)로 이동.
// 레인/크기 계산이 겹침을 구조적으로 막으므로 여기선 배치만 담당.
export default function Character({ coin, rate, index, count, sceneWidth, trackTop, trackHeight, size, pad = 18 }) {
  const x = laneX(index, count, sceneWidth, size);
  const target = charY(rate, trackHeight, size, pad, 0.2);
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

  const up = (Number(rate) || 0) >= 0;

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
      <Image source={coin.sprite} style={{ width: size, height: size }} resizeMode="contain" />
      <View style={{ position: "absolute", top: -16, left: -8, right: -8, alignItems: "center" }}>
        <Text
          numberOfLines={1}
          style={{ fontFamily: theme.font.pixel, fontSize: 10, color: up ? theme.colors.up : theme.colors.down, includeFontPadding: false }}
        >
          {pct(rate)}
        </Text>
      </View>
    </Animated.View>
  );
}
