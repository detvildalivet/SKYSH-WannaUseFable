import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, View, Text } from "react-native";
import { COINS } from "../data/coins";
import theme from "../theme";

const WHALE_W = 80;
const WHALE_H = 50;
const GIFT_W = 20;
const GIFT_H = 20;

export default function BalloonWhale({ visible, event, sceneW, sceneH }) {
  const translateX = useRef(new Animated.Value(sceneW || 400)).current;
  const [popup, setPopup] = useState(false);

  useEffect(() => {
    if (!visible || !sceneW) return;
    translateX.setValue(sceneW);
    setPopup(false);
    Animated.timing(translateX, {
      toValue: -100,
      duration: 4000,
      useNativeDriver: true,
    }).start(() => setPopup(false));
  }, [visible, sceneW]);

  const coin = COINS.find((c) => c.market === event?.market);
  const coinName = coin ? coin.name : (event?.market || "");

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: Math.round((sceneH || 200) * 0.15),
        left: 0,
        zIndex: 10,
        transform: [{ translateX }],
      }}
    >
      <Pressable onPress={() => setPopup((v) => !v)}>
        {/* Whale body: large oval */}
        <View
          style={{
            width: WHALE_W,
            height: WHALE_H,
            borderRadius: WHALE_H / 2,
            backgroundColor: "#1565C0",
          }}
        />
        {/* Gift box dangling below whale */}
        <View
          style={{
            position: "absolute",
            left: (WHALE_W - GIFT_W) / 2,
            top: WHALE_H + 6,
            width: GIFT_W,
            height: GIFT_H,
            backgroundColor: "#D97706",
          }}
        />
      </Pressable>
      {popup && (
        <View
          style={{
            position: "absolute",
            top: WHALE_H + GIFT_H + 14,
            left: -40,
            backgroundColor: "rgba(255,255,255,0.96)",
            borderRadius: theme.radius.md,
            padding: theme.spacing.sm,
            borderWidth: 1,
            borderColor: theme.colors.upbitBlue,
            width: 160,
            zIndex: 20,
          }}
        >
          <Text
            style={{
              fontFamily: theme.font.bold,
              color: theme.colors.upbitBlue,
              fontSize: 14,
            }}
          >
            {coinName}
          </Text>
          <Text
            style={{
              fontFamily: theme.font.regular,
              color: theme.colors.text,
              fontSize: 12,
              marginTop: 4,
            }}
          >
            큰손이 나타났습니다!
          </Text>
        </View>
      )}
    </Animated.View>
  );
}
