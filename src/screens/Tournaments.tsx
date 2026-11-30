import { ResponsiveGrid } from '../components/ResponsiveGrid';
import React, { useState } from 'react';
import { Image, Text, View } from 'react-native';
import LinearGradient from '../components/Gradient';
import { Trophy } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlowParams } from '../navigation/types';
import { tournaments } from '../data/tournaments';
import { laneImages } from '../data/images';
import { Button, Page, Intro, Chips, Empty, Field } from '../components/UI';
import { styles as s, colors } from '../theme';
import { useApp } from '../store/AppStore';
type Props<N extends keyof FlowParams> = NativeStackScreenProps<FlowParams, N>;
export function TournamentsScreen({ navigation }: Props<'Home'>) {
  const [tab, setTab] = useState('Upcoming');
  const upcoming = tournaments.filter(
    t => new Date(`${t.date}T${t.time}:00`).getTime() > Date.now(),
  );
  return (
    <Page wide>
      <Intro
        title="Perfect Strike bowling tournaments"
        description="Big games. Unforgettable moments. Follow the competition."
      />
      <LinearGradient colors={[colors.selected, colors.surface]} style={[s.card, s.pad]}>
        <View style={s.row}>
          <Trophy size={65} color={colors.gold} />
          <View style={{ flex: 1, gap: 12 }}>
            <Text style={[s.eyebrow, { color: colors.gold }]}>
              THE STAGE IS SET
            </Text>
            <Text style={s.title}>Where legends roll.</Text>
            <Text style={s.muted}>Follow the Perfect Strike championship season.</Text>
          </View>
        </View>
      </LinearGradient>
      <Chips
        values={['Upcoming', 'Live', 'Results']}
        value={tab}
        onChange={setTab}
      />
      {tab === 'Upcoming' ? (
        upcoming.length ? (
          <ResponsiveGrid>
            {upcoming.map(t => (
              <View key={t.id} style={s.card}>
                <Image source={laneImages[t.image]} style={s.hero} />
                <View style={s.pad}>
                  <Text style={s.eyebrow}>UPCOMING</Text>
                  <Text style={s.heading}>{t.name}</Text>
                  <Text style={s.muted}>
                    {t.date} · {t.time}
                    {'\n'}
                    {t.zone}
                    {'\n'}
                    {t.format}
                  </Text>
                  <Button
                    title="View Tournament"
                    outline
                    onPress={() =>
                      navigation.navigate('Tournament', { id: t.id })
                    }
                  />
                </View>
              </View>
            ))}
          </ResponsiveGrid>
        ) : (
          <Empty title="No upcoming tournaments" />
        )
      ) : (
        <>
          <Empty
            title={
              tab === 'Live'
                ? 'No tournaments are currently live.'
                : 'No results published yet.'
            }
            description="Club scores and participant results will appear when supplied. No scores have been added."
          />
          <Button
            title="Explore upcoming competitions"
            onPress={() => setTab('Upcoming')}
          />
        </>
      )}
    </Page>
  );
}
export function TournamentScreen({ navigation, route }: Props<'Tournament'>) {
  const t = tournaments.find(x => x.id === route.params.id)!;
  const { state, update } = useApp();
  const [note, setNote] = useState(state.registrations[t.id] || '');
  return (
    <Page back="Tournaments" onBack={() => navigation.goBack()}>
      <Image
        source={laneImages[t.image]}
        style={[s.hero, { borderRadius: 16 }]}
      />
      <Text style={s.eyebrow}>PERFECT STRIKE CHAMPIONSHIP SEASON</Text>
      <Text style={s.title}>{t.name}</Text>
      <Text style={s.muted}>{t.description}</Text>
      <View style={[s.card, s.pad]}>
        <Text style={s.muted}>
          Date: {t.date} · {t.time}
          {'\n'}Zone: {t.zone}
          {'\n'}Participants: {t.participants}
          {'\n'}Format: {t.format}
        </Text>
      </View>
      <Text style={s.heading}>Format & participation</Text>
      <Text style={s.muted}>
        {t.format}. Contact club staff for participation details and the
        confirmed match schedule.
      </Text>
      <Text style={s.heading}>Participant preview</Text>
      <Empty
        title="No participants added"
        description="Participant names and scores have not been provided."
      />
      <Field
        label="My tournament notes"
        placeholder="Add your own notes…"
        multiline
        value={note}
        onChangeText={setNote}
      />
      <Button
        title="Save my notes"
        onPress={() =>
          update(v => ({
            ...v,
            registrations: { ...v.registrations, [t.id]: note.trim() },
          }))
        }
      />
    </Page>
  );
}
