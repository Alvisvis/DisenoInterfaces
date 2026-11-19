import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import LoginScreen from "../screens/loginScreen";
const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#8E1822",
        },
        headerTintColor: "#FFFFFF",
        
        
        tabBarActiveTintColor: "#FF4545",
        tabBarInactiveTintColor: "#B58A8A",
      }}
    >
      <Tab.Screen
        name="Login"
        component={LoginScreen}
      />

      
    </Tab.Navigator>
  );
}
