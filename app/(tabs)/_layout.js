import { Tabs } from "expo-router";
import { Text } from "react-native";
import LogoutButton from "../../src/components/LogoutButton";
import theme from "../../src/theme";

function TabLabel({ label, focused }) {
  return (
    <Text
      style={{
        fontFamily: focused ? theme.font.bold : theme.font.regular,
        color: focused ? theme.colors.upbitBlue : theme.colors.sub,
        fontSize: 12,
      }}
    >
      {label}
    </Text>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerRight: () => <LogoutButton />,
        headerTitleStyle: { fontFamily: theme.font.bold, color: theme.colors.upbitBlue },
        headerStyle: { backgroundColor: "#fff" },
        tabBarStyle: { backgroundColor: "#fff" },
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
