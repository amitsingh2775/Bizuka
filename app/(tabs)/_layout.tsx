import { Tabs } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import clsx from "clsx";

// Constants aur Data import karein
import { AppTabs } from "@/constants/data"; 
import { colors, components } from "@/constants/theme";

const tabBar = components.tabBar;

const TabIcon = ({ focused, icon: Icon }: TabIconProps) => {
  return (
    // 'tabs-icon' class jo aapne CSS layer mein define ki hai
    <View className="tabs-icon">
      {/* 'tabs-pill' aur 'tabs-active' (accent color) ka use */}
      <View className={clsx('tabs-pill', focused && 'tabs-active')}>
        <Icon 
          size={24} 
          // Agar focused hai toh white, warna muted foreground
          color={focused ? "#FFFFFF" : "#e8def8"} 
          strokeWidth={focused ? 2.4 : 2}
        />
      </View>
    </View>
  );
};

const TabLayout = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          // Aapke constants se height aur spacing
          bottom: Math.max(insets.bottom, tabBar.horizontalInset),
          height: tabBar.height,
          marginHorizontal: tabBar.horizontalInset,
          borderRadius: tabBar.radius,
          backgroundColor: colors.primary, // Navy color (#081126)
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarItemStyle: {
          // Icon ko center karne ke liye vertical padding
          paddingVertical: (tabBar.height - tabBar.iconFrame) / 2,
        },
      }}
    >
      {AppTabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} icon={tab.icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabLayout;