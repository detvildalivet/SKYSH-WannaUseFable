import { Pressable, Text, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext";
import theme from "../theme";

export default function LogoutButton() {
  const { logout } = useAuth();
  const router = useRouter();

  function onPress() {
    Alert.alert("로그아웃", "정말 로그아웃하시겠어요?", [
      { text: "취소", style: "cancel" },
      {
        text: "로그아웃",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/login");
        },
      },
    ]);
  }

  return (
    <Pressable
      onPress={onPress}
      style={{
        marginRight: theme.spacing.md,
        marginBottom: 6,
        paddingVertical: 5,
        paddingHorizontal: 12,
        backgroundColor: theme.colors.up,
        borderWidth: theme.pixel.border,
        borderColor: theme.colors.ink,
        borderRadius: theme.pixel.radiusRound,
      }}
    >
      <Text style={{ color: "#fff", fontFamily: theme.font.pixel, fontSize: 12, includeFontPadding: false }}>로그아웃</Text>
    </Pressable>
  );
}
