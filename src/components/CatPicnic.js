import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";

const CAT_POSITIONS = [0.2, 0.5, 0.8];
const CAT_W = 16;
const CAT_H = 12;

export default function CatPicnic({ visible, railTop, sceneW, onDone }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) return;
    opacity.setValue(0);
    Animated.sequence([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.delay(3000),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => onDone && onDone());
  }, [visible]);

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: sceneW,
        height: railTop + 30,
        opacity,
      }}
    >
      {CAT_POSITIONS.map((p, i) => (
        <View
          key={i}
          style={{
            position: "absolute",
            left: sceneW * p - CAT_W / 2,
            top: railTop - CAT_H - 2,
            width: CAT_W,
            height: CAT_H,
            borderRadius: 6,
            backgroundColor: "#9CA3AF",
          }}
        />
      ))}
    </Animated.View>
  );
}
