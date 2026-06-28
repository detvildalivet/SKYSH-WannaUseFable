import { useEffect, useRef } from "react";
import { Animated, Image } from "react-native";
import { charX } from "../utils/market";

const CHAR_W = 64;
const CHAR_H = 64;

// railTop: top y of the rail strip. Character feet lock to rail surface.
export default function Character({ coin, rate, trackWidth, railTop }) {
  const x = useRef(
    new Animated.Value(charX(rate, trackWidth, CHAR_W, 8, 0.2))
  ).current;

  useEffect(() => {
    Animated.timing(x, {
      toValue: charX(rate, trackWidth, CHAR_W, 8, 0.2),
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [rate, trackWidth]);

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: railTop - CHAR_H + 6,
        transform: [{ translateX: x }],
        width: CHAR_W,
        height: CHAR_H,
        zIndex: 3,
      }}
    >
      <Image
        source={coin.sprite}
        style={{ width: CHAR_W, height: CHAR_H }}
        resizeMode="contain"
      />
    </Animated.View>
  );
}
