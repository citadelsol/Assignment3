import colors from "@/styles/colors";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Tabs, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";

export default function TabsLayout() {
  const { name, activity } = useLocalSearchParams(); // Retrieve passed data
  const router = useRouter();

  /*
  If we want ot run a side function outside outside of main functionality
  Use this to do certain set up features when the page loads OR
  when the variables name or actuvity change
  The dependency array [name, activity] tells the useEffect 
  which values it depends upon
  */

  useEffect(() => {
    if (!name || !activity) {
      router.replace("/"); // Redirect to entry screen if no data
    }
  }, [name, activity]);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.secondary,
        tabBarInactiveTintColor: colors.mediumgrey,
        headerStyle: {
          backgroundColor: colors.secondary,
        },
        headerShadowVisible: false,
        headerTintColor: colors.darkbackground,
        tabBarStyle: {
          backgroundColor: colors.lightbackground,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: name + "'s Home",
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "home-sharp" : "home-outline"}
              size={24}
              color={color}
            />
          ),
        }}
        initialParams={{ name, activity }}
      />
      <Tabs.Screen
        name="family"
        options={{
          headerTitle: name + "'s Family",
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "people" : "people-outline"}
              size={24}
              color={color}
            />
          ),
        }}
        initialParams={{ name, activity }}
      />
      <Tabs.Screen
        name="school"
        options={{
          headerTitle: "School Activity: " + activity,
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "school" : "school-outline"}
              size={24}
              color={color}
            />
          ),
        }}
        initialParams={{ name, activity }}
      />
    </Tabs>
  );
}
