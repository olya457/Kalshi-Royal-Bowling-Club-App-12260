import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppProvider, useApp } from '../src/store/AppStore';
import { available, validDate } from '../src/utils/bookings';
import { totalXP } from '../src/data/challenges';
jest.mock('@react-native-async-storage/async-storage', () => {
  const data = new Map<string, string>();
  return {
    getItem: jest.fn(async (key: string) => data.get(key) ?? null),
    setItem: jest.fn(async (key: string, value: string) => {
      data.set(key, value);
    }),
    clear: jest.fn(async () => {
      data.clear();
    }),
  };
});
const booking = {
  id: 'test',
  laneId: 'lane-1',
  date: '2099-12-01',
  time: '15:00',
  duration: 90,
  players: 2,
  total: 37.5,
  cancelled: false,
};
it('rejects invalid dates, overlapping bookings and sessions beyond closing', () => {
  expect(validDate('2026-02-30')).toBe(false);
  expect(validDate('2028-02-29')).toBe(true);
  expect(available([booking], 'lane-1', booking.date, '16:00', 60)).toBe(false);
  expect(available([booking], 'lane-1', booking.date, '16:30', 60)).toBe(true);
  expect(available([booking], 'lane-2', booking.date, '15:00', 60)).toBe(true);
  expect(
    available(
      [{ ...booking, cancelled: true }],
      'lane-1',
      booking.date,
      '15:00',
      60,
    ),
  ).toBe(true);
  expect(available([], 'lane-1', booking.date, '22:00', 120)).toBe(false);
  expect(available([], 'lane-1', '2020-01-01', '15:00', 60)).toBe(false);
});
it('awards points only for completed challenges', () => {
  expect(totalXP({ 'challenge-1': 'started' })).toBe(0);
  expect(
    totalXP({ 'challenge-1': 'completed', 'challenge-20': 'completed' }),
  ).toBe(550);
});
it('serializes updates, persists user data, and restores it after remounting', async () => {
  await AsyncStorage.clear();
  let api: ReturnType<typeof useApp>;
  function Probe() {
    api = useApp();
    return null;
  }
  let tree: ReturnType<typeof TestRenderer.create>;
  await act(async () => {
    tree = TestRenderer.create(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
  });
  expect(api!.state.bookings).toHaveLength(0);
  await act(async () => {
    await Promise.all([
      api!.update(v => ({ ...v, bookings: [booking] })),
      api!.update(v => ({ ...v, onboarded: true })),
    ]);
  });
  expect(api!.state.bookings).toHaveLength(1);
  expect(api!.state.onboarded).toBe(true);
  await act(async () => {
    tree!.unmount();
  });
  await act(async () => {
    tree = TestRenderer.create(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
  });
  expect(api!.state.bookings[0].id).toBe('test');
  expect(api!.state.onboarded).toBe(true);
  await act(async () => {
    tree!.unmount();
  });
});
