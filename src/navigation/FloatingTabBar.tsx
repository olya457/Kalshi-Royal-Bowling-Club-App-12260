import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  CalendarDays,
  Utensils,
  Target,
  Map,
  Trophy,
  BookOpen,
} from 'lucide-react-native';
import { useLayout } from '../hooks/useLayout';
import { colors } from '../theme';
import { tabBarBottom, tabBarHeight, tabBarStyle } from './tabBarStyle';
const icons = {
  'Lane Booking': CalendarDays,
  'Bowling Food': Utensils,
  Challenges: Target,
  'Club Map': Map,
  Tournaments: Trophy,
  Learn: BookOpen,
};
export function FloatingTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const { sidebar } = useLayout();
  const insets = useSafeAreaInsets();
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () =>
      setKeyboardVisible(true),
    );
    const hide = Keyboard.addListener('keyboardDidHide', () =>
      setKeyboardVisible(false),
    );
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  const tabs = state.routes.map((route, index) => {
    const selected = state.index === index;
    const Icon = icons[route.name as keyof typeof icons] ?? BookOpen;
    const options = descriptors[route.key].options;
    return (
      <Pressable
        key={route.key}
        accessibilityRole="tab"
        accessibilityLabel={options.tabBarAccessibilityLabel ?? route.name}
        accessibilityState={{ selected }}
        testID={options.tabBarButtonTestID}
        onLongPress={() =>
          navigation.emit({ type: 'tabLongPress', target: route.key })
        }
        onPress={() => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!selected && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        }}
        style={({ pressed }) => [
          dock.button,
          sidebar ? dock.railButton : dock.bottomButton,
          pressed && dock.pressed,
        ]}
      >
        <View style={[dock.icon, selected && tabBarStyle.activeIcon]}>
          <Icon
            size={24}
            color={selected ? colors.accent : colors.muted}
            strokeWidth={selected ? 2.4 : 1.8}
          />
        </View>
      </Pressable>
    );
  });
  if (sidebar) {
    return (
      <View
        style={[
          dock.railSpace,
          {
            paddingTop: insets.top + 20,
            paddingBottom: insets.bottom + 20,
            paddingLeft: insets.left + 16,
            width: insets.left + 96,
          },
        ]}
      >
        <View style={[tabBarStyle.panel, dock.rail]}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={dock.railContent}
            keyboardShouldPersistTaps="handled"
          >
            {tabs}
          </ScrollView>
        </View>
      </View>
    );
  }
  if (keyboardVisible) {
    return null;
  }
  return (
    <View
      style={[
        tabBarStyle.panel,
        dock.bottom,
        { start: Math.max(16, insets.left), end: Math.max(16, insets.right) },
      ]}
    >
      {tabs}
    </View>
  );
}
const dock = StyleSheet.create({
  railSpace: { alignSelf: 'stretch', backgroundColor: colors.bg },
  rail: { flex: 1, overflow: 'hidden' },
  railContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 8,
  },
  bottom: {
    position: 'absolute',
    bottom: tabBarBottom,
    height: tabBarHeight,
    paddingHorizontal: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    minHeight: 48,
  },
  railButton: { width: 60, height: 48 },
  bottomButton: { flex: 1, height: '100%' },
  pressed: { opacity: 0.65 },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
