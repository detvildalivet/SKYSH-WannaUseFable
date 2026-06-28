import { useState } from "react";
import { View, Pressable } from "react-native";
import Sun from "./Sun";
import Cloud from "./Cloud";
import RainOverlay from "./RainOverlay";
import WeatherPopup from "./WeatherPopup";

// mood: 'sunny'|'cloudy', kimp: 'shine'|'rain', size: {width,height}
export default function Weather({ mood, kimp, size }) {
  const [open, setOpen] = useState(false);
  const isSunny = mood === "sunny";
  return (
    <>
      {/* 날씨 오브젝트: 우측 상단 가이드 피해서 좌측~중앙 상단 배치 */}
      <View style={{ position: "absolute", top: 12, left: size.width / 2 - 28, alignItems: "center", zIndex: 4 }}>
        <Pressable onPress={() => setOpen((v) => !v)}>
          {isSunny ? <Sun /> : <Cloud />}
        </Pressable>
        {/* 해: 아래 팝업 */}
        {open && isSunny && (<View style={{ marginTop: 6 }}><WeatherPopup message="장이 좋습니다" /></View>)}
      </View>
      {/* 먹구름: 위 팝업 */}
      {open && !isSunny && (
        <View style={{ position: "absolute", top: 12 - 56, left: size.width / 2 - 110, zIndex: 6 }}>
          <WeatherPopup message="장이 좋지 않습니다" />
        </View>
      )}
      {kimp === "rain" && <RainOverlay width={size.width} height={size.height} />}
    </>
  );
}
