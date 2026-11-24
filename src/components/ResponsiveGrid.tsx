import React, { Children, useState } from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { columnsFor } from '../hooks/useLayout';
export function ResponsiveGrid({
  children,
  minWidth = 300,
}: {
  children: React.ReactNode;
  minWidth?: number;
}) {
  const [width, setWidth] = useState(0);
  const { fontScale } = useWindowDimensions();
  const columns = columnsFor(width, minWidth, fontScale);
  const itemWidth = width
    ? Math.max(0, (width - 16 * (columns - 1)) / columns)
    : undefined;
  return (
    <View
      style={grid.container}
      onLayout={e => setWidth(e.nativeEvent.layout.width)}
    >
      {Children.toArray(children).map((child, i) => (
        <View
          key={React.isValidElement(child) ? child.key ?? i : i}
          style={[grid.item, { width: itemWidth ?? '100%' }]}
        >
          {child}
        </View>
      ))}
    </View>
  );
}
const grid = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    alignItems: 'stretch',
  },
  item: { flexGrow: 0 },
});
