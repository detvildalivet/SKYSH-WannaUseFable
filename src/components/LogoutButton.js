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
        paddingVertical: 6,
        paddingHorizontal: 12,
        backgroundColor: theme.colors.up,
        borderRadius: theme.radius.sm,
      }}
    >
      <Text style={{ color: "#fff", fontFamily: theme.font.bold }}>로그아웃</Text>
    </Pressable>
  );
}
