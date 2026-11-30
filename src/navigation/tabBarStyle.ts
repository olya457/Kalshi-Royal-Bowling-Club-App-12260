import { StyleSheet } from 'react-native';
import { colors } from '../theme';
export const tabBarBottom = 20;
export const tabBarHeight = 68;
export const tabContentPadding = tabBarBottom + tabBarHeight + 20;
export const tabBarStyle = StyleSheet.create({
  panel: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderTopWidth: 1,
    borderColor: colors.border,
    borderTopColor: colors.border,
    borderRadius: 24,
    paddingTop: 0,
    paddingBottom: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 10,
  },
  bottom: {
    position: 'absolute',
    bottom: tabBarBottom,
    start: 16,
    end: 16,
    height: tabBarHeight,
    paddingHorizontal: 6,
  },
  sidebar: {
    width: 80,
    marginLeft: 16,
    marginTop: 20,
    marginBottom: 20,
    paddingVertical: 12,
  },
  activeIcon: { backgroundColor: colors.selected, borderColor: colors.accent },
});
