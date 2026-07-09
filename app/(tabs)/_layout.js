import { Tabs } from "expo-router";
import { Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import LogoutButton from "../../src/components/LogoutButton";
import theme from "../../src/theme";

function TabLabel({ label, focused }) {
  return (
    <Text
      style={{
        fontFamily: theme.font.pixel,
        color: focused ? theme.colors.upbitBlue : theme.colors.sub,
        fontSize: theme.size.lg,
        includeFontPadding: false,
      }}
    >
      {label}
    </Text>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const { headerBase, headerExtra, tabBase, tabExtra } = theme.layout;

  return (
    <Tabs
      screenOptions={{
        headerRight: () => <LogoutButton />,
        headerTitleStyle: { fontFamily: theme.font.pixel, fontSize: theme.size.lg, color: theme.colors.upbitBlue },
        headerStyle: {
          backgroundColor: theme.colors.chrome,
          borderBottomWidth: theme.pixel.border,
          borderBottomColor: theme.colors.ink,
          height: headerBase + insets.top + headerExtra,
        },
        tabBarStyle: {
          backgroundColor: theme.colors.chrome,
          borderTopWidth: theme.pixel.border,
          borderTopColor: theme.colors.ink,
          height: tabBase + insets.bottom + tabExtra,
        },
      }}
    >
      <Tabs.Screen
        name="garden"
        options={{
          title: "나의 정원",
          tabBarIcon: () => null,
          tabBarLabel: ({ focused }) => <TabLabel label="정원" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="assets"
        options={{
          title: "나의 자산",
          tabBarIcon: () => null,
          tabBarLabel: ({ focused }) => <TabLabel label="자산" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: "코인 상점",
          tabBarIcon: () => null,
          tabBarLabel: ({ focused }) => <TabLabel label="상점" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
