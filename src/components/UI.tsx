import React, { useRef, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
  TextInput,
  TextInputProps,
  StyleSheet,
  Animated,
} from 'react-native';
import LinearGradient from './Gradient';
import { ChevronLeft, Trophy, Sparkles } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, styles as s } from '../theme';
import { useIsFocused } from '@react-navigation/native';
import { Entrance, BowlingMotion, useReducedMotion } from './Motion';
import { useLayout } from '../hooks/useLayout';
import { tabContentPadding } from '../navigation/tabBarStyle';
export function Button({
  title,
  onPress,
  outline = false,
  disabled = false,
}: {
  title: string;
  onPress: () => void | Promise<void>;
  outline?: boolean;
  disabled?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const reduced = useReducedMotion();
  const scale = useRef(new Animated.Value(1)).current;
  const press = (value: number) => {
    if (!reduced) {
      Animated.spring(scale, {
        toValue: value,
        useNativeDriver: true,
        speed: 30,
        bounciness: 4,
      }).start();
    }
  };
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPressIn={() => press(0.97)}
        onPressOut={() => press(1)}
        accessibilityRole="button"
        accessibilityState={{ disabled: disabled || busy }}
        disabled={disabled || busy}
        onPress={async () => {
          setBusy(true);
          try {
            await onPress();
          } catch {
            Alert.alert(
              'Unable to save',
              'Please try again. Your changes have not been saved.',
            );
          } finally {
            setBusy(false);
          }
        }}
        style={{ opacity: disabled ? 0.45 : 1 }}
      >
        <LinearGradient
          colors={
            outline
              ? [colors.surface, colors.surface]
              : [colors.accent, colors.accentEnd]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            u.button,
            outline && { borderWidth: 1, borderColor: colors.border },
          ]}
        >
          <Text
            style={{
              color: outline ? colors.text : colors.onAccent,
              fontSize: 14,
              fontWeight: '600',
              textAlign: 'center',
            }}
          >
            {busy ? 'Saving…' : title}
          </Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}
export function Page({
  children,
  back,
  onBack,
  scrollRef,
  wide = false,
}: {
  children: React.ReactNode;
  back?: string;
  onBack?: () => void;
  scrollRef?: React.RefObject<ScrollView | null>;
  wide?: boolean;
}) {
  const focused = useIsFocused();
  const layout = useLayout();
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={s.page}>
      <View style={u.header}>
        <View style={u.logo}>
          <Trophy size={21} color={colors.accent} />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: colors.text,
              fontSize: 18,
              letterSpacing: 1,
              fontWeight: '700',
            }}
          >
            Perfect Strike
          </Text>
          <Text
            style={{ color: colors.muted, fontSize: 10, letterSpacing: 2.5 }}
          >
            Club
          </Text>
        </View>
        {layout.compact ? (
          <Sparkles color={colors.muted} size={20} />
        ) : (
          <BowlingMotion active={focused} />
        )}
      </View>
      <Entrance active={focused} style={s.page}>
        <ScrollView
          ref={scrollRef}
          automaticallyAdjustKeyboardInsets
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            s.content,
            {
              padding: layout.gutter,
              paddingBottom: layout.sidebar ? 32 : tabContentPadding,
              maxWidth: wide ? layout.maxWidth : 760,
            },
          ]}
        >
          {back && (
            <Pressable
              accessibilityRole="button"
              onPress={onBack}
              style={[s.row, { paddingVertical: 12 }]}
            >
              <ChevronLeft size={18} color={colors.muted} />
              <Text style={s.muted}>Back to {back}</Text>
            </Pressable>
          )}
          {children}
          <View
            style={{
              marginTop: 20,
              gap: 12,
              borderTopWidth: 1,
              borderColor: colors.border,
              paddingTop: 25,
            }}
          >
            <Text style={s.small}>
              Perfect Strike Club / A better way to play.
            </Text>
            <Text style={s.small}>
              Perfect Strike Club · Independent club concept
            </Text>
          </View>
        </ScrollView>
      </Entrance>
    </SafeAreaView>
  );
}
export function Intro({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <View style={s.section}>
      <Text style={s.eyebrow}>● LET THE GOOD TIMES ROLL</Text>
      <Text style={s.title}>{title}</Text>
      {description && <Text style={s.muted}>{description}</Text>}
    </View>
  );
}
export function Chips({
  values,
  value,
  onChange,
}: {
  values: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8 }}
    >
      {values.map(v => (
        <Pressable
          key={v}
          onPress={() => onChange(v)}
          accessibilityRole="button"
          accessibilityState={{ selected: v === value }}
          style={[
            u.chip,
            v === value && {
              backgroundColor: colors.selected,
              borderColor: colors.accent,
            },
          ]}
        >
          <Text
            style={{
              color: v === value ? colors.accent : colors.muted,
              fontSize: 13,
            }}
          >
            {v}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
export function Empty({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <View style={[s.card, s.pad, { paddingVertical: 32 }]}>
      <Text style={s.heading}>{title}</Text>
      {description && <Text style={s.muted}>{description}</Text>}
    </View>
  );
}
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={s.text}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.muted}
        {...props}
        style={[s.input, props.style]}
      />
    </View>
  );
}
export function Counter({
  value,
  onChange,
  min = 1,
  max = 99,
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <View style={s.row}>
      <Button
        title="−"
        outline
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
      />
      <Text style={s.text}>{value}</Text>
      <Button
        title="+"
        outline
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}
const u = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  logo: {
    height: 44,
    width: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.selected,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    minHeight: 46,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: 17,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
  },
});
