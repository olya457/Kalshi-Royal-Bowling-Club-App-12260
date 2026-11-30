import React from 'react';
import { FloatingTabBar } from './FloatingTabBar';
import { tabBarStyle } from './tabBarStyle';
import { useLayout } from '../hooks/useLayout';
import { useReducedMotion } from '../components/Motion';
import { LearnScreen, ResourceScreen } from '../screens/Learn';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  NativeStackNavigationOptions,
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import { FlowParams } from './types';
import {
  LanesScreen,
  LaneScreen,
  ReserveScreen,
  BookingsScreen,
} from '../screens/Lanes';
import {
  FoodScreen,
  FoodDetailScreen,
  CartScreen,
  OrdersScreen,
  ReceiptScreen,
} from '../screens/Food';
import {
  ChallengesScreen,
  ChallengeScreen,
  AchievementsScreen,
} from '../screens/Challenges';
import { TournamentsScreen, TournamentScreen } from '../screens/Tournaments';
import { ClubMapScreen } from '../screens/ClubMap';
import { colors } from '../theme';
const Stack = createNativeStackNavigator<FlowParams>();
const Tabs = createBottomTabNavigator();
const options = {
  headerShown: false,
  contentStyle: { backgroundColor: colors.bg },
};
function useStackOptions(): NativeStackNavigationOptions {
  const reduced = useReducedMotion();
  return { ...options, animation: reduced ? 'none' : 'slide_from_right' };
}
function LanesFlow() {
  return (
    <Stack.Navigator screenOptions={useStackOptions()}>
      <Stack.Screen name="Home" component={LanesScreen} />
      <Stack.Screen name="Lane" component={LaneScreen} />
      <Stack.Screen name="Reserve" component={ReserveScreen} />
      <Stack.Screen name="Bookings" component={BookingsScreen} />
      <Stack.Screen name="Receipt" component={ReceiptScreen} />
    </Stack.Navigator>
  );
}
function FoodFlow() {
  return (
    <Stack.Navigator screenOptions={useStackOptions()}>
      <Stack.Screen name="Home" component={FoodScreen} />
      <Stack.Screen name="Food" component={FoodDetailScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Orders" component={OrdersScreen} />
      <Stack.Screen name="Receipt" component={ReceiptScreen} />
    </Stack.Navigator>
  );
}
function ChallengesFlow() {
  return (
    <Stack.Navigator screenOptions={useStackOptions()}>
      <Stack.Screen name="Home" component={ChallengesScreen} />
      <Stack.Screen name="Challenge" component={ChallengeScreen} />
      <Stack.Screen name="Achievements" component={AchievementsScreen} />
    </Stack.Navigator>
  );
}
function TournamentsFlow() {
  return (
    <Stack.Navigator screenOptions={useStackOptions()}>
      <Stack.Screen name="Home" component={TournamentsScreen} />
      <Stack.Screen name="Tournament" component={TournamentScreen} />
    </Stack.Navigator>
  );
}
function LearnFlow() {
  return (
    <Stack.Navigator screenOptions={useStackOptions()}>
      <Stack.Screen name="Home" component={LearnScreen} />
      <Stack.Screen name="Resource" component={ResourceScreen} />
    </Stack.Navigator>
  );
}
export function AppNavigator() {
  const { sidebar } = useLayout();
  const reduced = useReducedMotion();
  return (
    <NavigationContainer
      theme={{
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          background: colors.bg,
          card: colors.surface,
          primary: colors.accent,
          border: colors.border,
          text: colors.text,
        },
      }}
    >
      <Tabs.Navigator
        tabBar={props => <FloatingTabBar {...props} />}
        safeAreaInsets={{ bottom: 0 }}
        screenOptions={({ route }) => ({
          headerShown: false,
          animation: reduced ? 'none' : 'fade',
          tabBarPosition: sidebar ? 'left' : 'bottom',
          tabBarShowLabel: false,
          tabBarAccessibilityLabel: route.name,
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: colors.accent,
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: [
            tabBarStyle.panel,
            sidebar ? tabBarStyle.sidebar : tabBarStyle.bottom,
          ],
        })}
      >
        <Tabs.Screen name="Lane Booking" component={LanesFlow} />
        <Tabs.Screen name="Bowling Food" component={FoodFlow} />
        <Tabs.Screen name="Challenges" component={ChallengesFlow} />
        <Tabs.Screen name="Club Map" component={ClubMapScreen} />
        <Tabs.Screen name="Tournaments" component={TournamentsFlow} />
        <Tabs.Screen name="Learn" component={LearnFlow} />
      </Tabs.Navigator>
    </NavigationContainer>
  );
}
