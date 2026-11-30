import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleSheet,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { colors } from '../theme';
const MotionContext = createContext(true);
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then(v => {
        if (alive) {
          setReduced(v);
        }
      })
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setReduced,
    );
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);
  return (
    <MotionContext.Provider value={reduced}>{children}</MotionContext.Provider>
  );
}
export const useReducedMotion = () => useContext(MotionContext);
export function Entrance({
  children,
  active = true,
  style,
}: {
  children: React.ReactNode;
  active?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const reduced = useReducedMotion();
  const progress = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    progress.stopAnimation();
    if (!active || reduced) {
      progress.setValue(1);
      return;
    }
    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 360,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
      isInteraction: false,
    });
    animation.start();
    return () => animation.stop();
  }, [active, reduced, progress]);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [12, 0],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}
export function BowlingMotion({ active = true }: { active?: boolean }) {
  const reduced = useReducedMotion();
  const roll = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!active || reduced) {
      roll.setValue(0);
      return;
    }
    roll.setValue(0);
    const animation = Animated.timing(roll, {
      toValue: 1,
      duration: 1200,
      delay: 150,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: true,
      isInteraction: false,
    });
    animation.start();
    return () => animation.stop();
  }, [active, reduced, roll]);
  return (
    <View
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={motion.lane}
    >
      <View style={motion.line} />
      <Animated.View
        style={[
          motion.ball,
          {
            transform: [
              {
                translateX: roll.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 58],
                }),
              },
              {
                rotate: roll.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0deg', '300deg'],
                }),
              },
            ],
          },
        ]}
      >
        <View style={motion.hole} />
      </Animated.View>
      {[0, 1, 2].map(i => (
        <Animated.View
          key={i}
          style={[
            motion.pin,
            {
              right: 8 + i * 6,
              top: 4 + (i % 2) * 8,
              transform: [
                {
                  rotate: roll.interpolate({
                    inputRange: [0, 0.7, 1],
                    outputRange: ['0deg', '0deg', `${i % 2 ? 70 : -65}deg`],
                  }),
                },
                {
                  translateX: roll.interpolate({
                    inputRange: [0, 0.7, 1],
                    outputRange: [0, 0, 4],
                  }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}
const motion = StyleSheet.create({
  lane: { width: 96, height: 32, overflow: 'hidden' },
  line: {
    position: 'absolute',
    height: 1,
    backgroundColor: colors.border,
    bottom: 3,
    left: 0,
    right: 0,
  },
  ball: {
    position: 'absolute',
    left: 2,
    top: 10,
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: colors.accent,
  },
  hole: {
    position: 'absolute',
    left: 5,
    top: 3,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.bg,
  },
  pin: {
    position: 'absolute',
    width: 4,
    height: 15,
    borderRadius: 3,
    backgroundColor: colors.text,
  },
});
