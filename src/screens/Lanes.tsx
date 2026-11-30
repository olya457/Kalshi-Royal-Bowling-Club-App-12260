import { ResponsiveGrid } from '../components/ResponsiveGrid';
import React, { useState } from 'react';
import { Alert, Image, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlowParams } from '../navigation/types';
import { lanes } from '../data/catalog';
import { laneImages, images } from '../data/images';
import {
  Button,
  Page,
  Intro,
  Chips,
  Field,
  Counter,
  Empty,
} from '../components/UI';
import { styles as s, colors } from '../theme';
import { useApp, recordId } from '../store/AppStore';
import { available, localDate } from '../utils/bookings';
type Props<N extends keyof FlowParams> = NativeStackScreenProps<FlowParams, N>;
export function LanesScreen({ navigation }: Props<'Home'>) {
  return (
    <Page wide>
      <Intro
        title="Choose your bowling lane"
        description="Find the perfect lane for your next bowling experience."
      />
      <Button
        title="My bookings"
        outline
        onPress={() => navigation.navigate('Bookings')}
      />
      <View style={s.card}>
        <Image source={images.lounge} style={s.hero} />
        <View style={[s.pad, { backgroundColor: colors.surface }]}>
          <Text style={s.eyebrow}>NOT JUST A GAME. AN EXPERIENCE.</Text>
          <Text style={[s.title, { fontSize: 32, lineHeight: 39 }]}>
            Your next great night{'\n'}starts with a{' '}
            <Text style={{ color: colors.accent }}>strike.</Text>
          </Text>
          <Text style={s.muted}>
            From classic frames to VIP nights. Find your lane, bring your
            people, and make it a Perfect Strike occasion.
          </Text>
          <Button
            title="Find your lane  →"
            onPress={() => navigation.navigate('Lane', { id: lanes[0].id })}
          />
        </View>
      </View>
      <Text style={s.heading}>Find your way to roll</Text>
      <ResponsiveGrid>
        {lanes.map((lane, i) => (
          <View key={lane.id} style={s.card}>
            <Image source={laneImages[i]} style={s.hero} />
            <View style={s.pad}>
              <Text style={s.eyebrow}>{lane.zone.toUpperCase()}</Text>
              <Text style={s.heading}>{lane.name}</Text>
              <Text style={s.muted}>{lane.subtitle}</Text>
              <Text style={s.muted}>
                2–{lane.capacity} players ◷ 60–120 min
              </Text>
              <View style={s.between}>
                <Text style={s.text}>
                  From <Text style={s.heading}>{lane.price}</Text> credits / hr
                </Text>
                <Button
                  title="View details →"
                  outline
                  onPress={() => navigation.navigate('Lane', { id: lane.id })}
                />
              </View>
            </View>
          </View>
        ))}
      </ResponsiveGrid>
    </Page>
  );
}
export function LaneScreen({ route, navigation }: Props<'Lane'>) {
  const lane = lanes.find(l => l.id === route.params.id)!;
  const index = lanes.indexOf(lane);
  return (
    <Page back="Lane Booking" onBack={() => navigation.goBack()}>
      <Image
        source={laneImages[index]}
        style={[s.hero, { height: 280, borderRadius: 16 }]}
      />
      <View style={s.row}>
        <Image
          source={laneImages[index]}
          style={{ flex: 1, height: 100, borderRadius: 12 }}
        />
        <Image
          source={images.lounge}
          style={{ flex: 1, height: 100, borderRadius: 12 }}
        />
      </View>
      <Text style={s.eyebrow}>THE PERFECT STRIKE EXPERIENCE</Text>
      <Text style={s.title}>{lane.name}</Text>
      <Text style={s.muted}>{lane.description}</Text>
      <Text style={s.muted}>
        2–{lane.capacity} players · 60, 90 or 120 minutes
      </Text>
      <Text style={s.heading}>Everything you need to play</Text>
      {lane.features.map(f => (
        <Text key={f} style={s.muted}>
          <Text style={{ color: colors.accent }}>✓ </Text>
          {f}
        </Text>
      ))}
      <Text style={s.heading}>From {lane.price} credits / hour</Text>
      <Button
        title="Book this lane"
        onPress={() => navigation.navigate('Reserve', { id: lane.id })}
      />
    </Page>
  );
}
export function ReserveScreen({ route, navigation }: Props<'Reserve'>) {
  const { state, update } = useApp();
  const [laneId, setLaneId] = useState(route.params.id),
    [date, setDate] = useState(''),
    [duration, setDuration] = useState('60'),
    [time, setTime] = useState(''),
    [players, setPlayers] = useState(2);
  const lane = lanes.find(l => l.id === laneId)!;
  const total = (lane.price * Number(duration)) / 60;
  const times = ['12:00', '13:30', '15:00', '16:30', '18:00', '19:30', '21:00'];
  return (
    <Page back="lane details" onBack={() => navigation.goBack()}>
      <Text style={s.eyebrow}>LANE RESERVATION</Text>
      <Text style={s.title}>Make time for a great game</Text>
      <View style={[s.card, s.pad]}>
        <Text style={s.text}>Lane type</Text>
        <Chips
          values={lanes.map(l => l.name)}
          value={lane.name}
          onChange={v => {
            setLaneId(lanes.find(l => l.name === v)!.id);
            setPlayers(2);
            setTime('');
          }}
        />
        <Field
          label="Date"
          placeholder={`YYYY-MM-DD · ${localDate()}`}
          value={date}
          onChangeText={v => {
            setDate(v);
            setTime('');
          }}
          keyboardType="numbers-and-punctuation"
          maxLength={10}
        />
        <Text style={s.text}>Session duration · minutes</Text>
        <Chips
          values={['60', '90', '120']}
          value={duration}
          onChange={v => {
            setDuration(v);
            setTime('');
          }}
        />
        <Text style={s.text}>Available start times</Text>
        <View style={s.wrap}>
          {times.map(t => (
            <Button
              key={t}
              title={t}
              outline={time !== t}
              disabled={
                !available(state.bookings, laneId, date, t, Number(duration))
              }
              onPress={() => setTime(t)}
            />
          ))}
        </View>
        <Text style={s.small}>
          Enter a future date to choose a time. Open 12:00–23:00.
        </Text>
        <Text style={s.text}>Players · 2–{lane.capacity}</Text>
        <Counter
          min={2}
          max={lane.capacity}
          value={players}
          onChange={setPlayers}
        />
        <View
          style={[s.pad, { backgroundColor: colors.raised, borderRadius: 12 }]}
        >
          <Text style={s.heading}>Your session</Text>
          <Text style={s.muted}>
            {lane.name} · {date || 'Choose a date'} {time}
          </Text>
          <Text style={s.muted}>
            {duration} minutes · {players} players
          </Text>
          <Text style={[s.heading, { color: colors.accent }]}>
            {total} credits
          </Text>
        </View>
        <Text style={s.small}>
          Saved on this device. Club availability and payment are not connected.
        </Text>
        <Button
          title="Generate booking QR"
          disabled={!time}
          onPress={async () => {
            const id = recordId('RB');
            await update(current => {
              if (
                !available(
                  current.bookings,
                  laneId,
                  date,
                  time,
                  Number(duration),
                )
              ) {
                throw new Error('Unavailable');
              }
              return {
                ...current,
                bookings: [
                  {
                    id,
                    laneId,
                    date,
                    time,
                    duration: Number(duration),
                    players,
                    total,
                    cancelled: false,
                  },
                  ...current.bookings,
                ],
              };
            });
            navigation.replace('Receipt', { id, kind: 'booking' });
          }}
        />
      </View>
    </Page>
  );
}
export function BookingsScreen({ navigation }: Props<'Bookings'>) {
  const { state, update } = useApp();
  return (
    <Page back="Lane Booking" onBack={() => navigation.popToTop()}>
      <Text style={s.eyebrow}>SAVED ON THIS DEVICE</Text>
      <Text style={s.title}>My bookings</Text>
      {[false, true].map(history => (
        <View key={String(history)} style={s.section}>
          <Text style={s.heading}>
            {history ? 'History' : 'Active'} bookings
          </Text>
          {state.bookings
            .filter(
              b =>
                (b.cancelled ||
                  new Date(`${b.date}T${b.time}:00`).getTime() +
                    b.duration * 60000 <
                    Date.now()) === history,
            )
            .map(b => (
              <View key={b.id} style={[s.card, s.pad]}>
                <Text style={s.heading}>
                  {lanes.find(l => l.id === b.laneId)?.name}
                </Text>
                <Text style={s.eyebrow}>
                  {b.cancelled ? 'CANCELLED' : history ? 'COMPLETED' : 'SAVED'}
                </Text>
                <Text style={s.muted}>
                  {b.date} · {b.time} · {b.players} players
                </Text>
                <Text style={s.small}>
                  {b.id} · {b.total} credits
                </Text>
                <Button
                  title="View QR code"
                  outline
                  onPress={() =>
                    navigation.navigate('Receipt', {
                      id: b.id,
                      kind: 'booking',
                    })
                  }
                />
                {!history && (
                  <Button
                    title="Cancel booking"
                    outline
                    onPress={() =>
                      Alert.alert(
                        'Cancel booking?',
                        'This will move it to your history.',
                        [
                          { text: 'Keep booking', style: 'cancel' },
                          {
                            text: 'Cancel booking',
                            style: 'destructive',
                            onPress: () => {
                              update(v => ({
                                ...v,
                                bookings: v.bookings.map(x =>
                                  x.id === b.id ? { ...x, cancelled: true } : x,
                                ),
                              })).catch(() =>
                                Alert.alert(
                                  'Unable to save',
                                  'Please try again.',
                                ),
                              );
                            },
                          },
                        ],
                      )
                    }
                  />
                )}
              </View>
            ))}
          {!state.bookings.some(
            b =>
              (b.cancelled ||
                new Date(`${b.date}T${b.time}:00`).getTime() +
                  b.duration * 60000 <
                  Date.now()) === history,
          ) && (
            <Empty
              title={`No ${history ? 'history' : 'active'} bookings yet.`}
            />
          )}
        </View>
      ))}
    </Page>
  );
}
