import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Profile from "../screens/Profile";
import {
  AntDesign,
  Feather,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
} from "@expo/vector-icons";
import Messages from "../screens/OrderDetails";
import HomeStack from "./HomeStack";
import Search from "../screens/Search";
import OrderDetails from "../screens/OrderDetails";
import { deco } from "../data/style";

const Tab = createBottomTabNavigator();

const HomeTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: deco.primary,
        tabBarInactiveTintColor: "black",
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarIcon: ({ focused }) => {
            let color = focused ? deco.primary : "black";
            return <AntDesign name="home" size={24} style={{ color: color }} />;
          },
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Search"
        component={Search}
        options={{
          tabBarIcon: ({ focused }) => {
            let color = focused ? deco.primary : "black";
            return <Feather name="search" size={24} style={{ color: color }} />;
          },
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrderDetails}
        options={{
          tabBarIcon: ({ focused }) => {
            let color = focused ? deco.primary : "black";
            return (
              <Octicons name="checklist" size={24} style={{ color: color }} />
            );
          },
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ focused }) => {
            let color = focused ? deco.primary : "black";
            return (
              <MaterialCommunityIcons
                name="account-circle-outline"
                size={24}
                style={{ color: color }}
              />
            );
          },
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
};

export default HomeTabs;
