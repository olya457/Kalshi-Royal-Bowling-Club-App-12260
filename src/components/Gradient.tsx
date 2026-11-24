import React from 'react';
import { StyleSheet, View } from 'react-native';
import NativeGradient from 'react-native-linear-gradient';
export default function Gradient({
  children,
  style,
  ...props
}: React.ComponentProps<typeof NativeGradient>) {
  return (
    <View style={[{ overflow: 'hidden' }, style]}>
      <NativeGradient
        {...props}
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}
