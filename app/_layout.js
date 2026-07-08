import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "../src/context/AuthContext";
import { WalletProvider } from "../src/context/WalletContext";
import Loading from "../src/components/Loading";

export default function RootLayout() {
  const [loaded] = useFonts({
    Pretendard: require("../assets/fonts/Pretendard-Regular.ttf"),
    "Pretendard-Bold": require("../assets/fonts/Pretendard-Bold.ttf"),
    Galmuri11: require("../assets/fonts/Galmuri11.ttf"),
  });
  if (!loaded) return <Loading />;
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <WalletProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </WalletProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
