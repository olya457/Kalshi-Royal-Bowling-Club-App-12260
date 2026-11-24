import { useWindowDimensions } from 'react-native';
export function layoutFor(width: number, height: number, fontScale = 1) {
  return {
    sidebar: width > height || width >= 900,
    compact: width < 380 || fontScale >= 1.4,
    short: height < 700,
    landscape: width > height,
    gutter: width < 380 ? 14 : 24,
    maxWidth: 1120,
  };
}
export function columnsFor(width: number, minWidth: number, fontScale = 1) {
  return Math.max(
    1,
    Math.min(
      3,
      Math.floor((width + 16) / (minWidth * Math.max(1, fontScale) + 16)),
    ),
  );
}
export function useLayout() {
  const { width, height, fontScale } = useWindowDimensions();
  return { ...layoutFor(width, height, fontScale), width, height, fontScale };
}
