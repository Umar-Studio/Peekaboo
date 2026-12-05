
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import HomeScreen from "../screens/HomeScreen";
import NewScanScreen from "../screens/NewScanScreen";
import ScanResultScreen from "../screens/ScanResultScreen";
import CheckDetailsScreen from "../screens/CheckDetailsScreen";

import { COLORS } from "../constants/theme";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.background,
        },
        headerTintColor: COLORS.white,
        headerTitleStyle: {
          fontWeight: "700",
        },
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: COLORS.background,
        },
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Signup"
        component={SignupScreen}
        options={{ title: "Create Account" }}
      />

      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="NewScan"
        component={NewScanScreen}
        options={{ title: "New Scan" }}
      />

      <Stack.Screen
        name="ScanResult"
        component={ScanResultScreen}
        options={{ title: "Scan Report" }}
      />

      <Stack.Screen
        name="CheckDetails"
        component={CheckDetailsScreen}
        options={{ title: "Check Details" }}
      />
    </Stack.Navigator>
  );
}
