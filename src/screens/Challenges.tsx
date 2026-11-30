import { ResponsiveGrid } from '../components/ResponsiveGrid';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import LinearGradient from '../components/Gradient';
import { Target, Shield, Trophy } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlowParams } from '../navigation/types';
import { challenges, totalXP } from '../data/challenges';
import { Button, Page, Intro, Chips } from '../components/UI';
import { styles as s, colors } from '../theme';
import { useApp } from '../store/AppStore';
type Props<N extends keyof FlowParams> = NativeStackScreenProps<FlowParams, N>;
export function ChallengesScreen({ navigation }: Props<'Home'>) {
  const { state } = useApp();
  const [category, setCategory] = useState('All');
  const xp = totalXP(state.challenges);
  const count = Object.values(state.challenges).filter(
    v => v === 'completed',
  ).length;
  return (
    <Page wide>
      <Intro
        title="Bowling challenges"
        description="Every frame is a chance to become a little more legendary."
      />
      <LinearGradient colors={[colors.selected, colors.surface]} style={[s.card, s.pad]}>
        <View style={s.row}>
          <Shield color={colors.accent} size={54} />
          <View style={{ flex: 1 }}>
            <Text style={s.eyebrow}>LEVEL {Math.floor(xp / 200) + 1}</Text>
            <Text style={s.heading}>
              {xp < 200
                ? 'Bowling Rookie'
                : xp < 1000
                ? 'Strike Seeker'
                : 'Perfect Strike Bowler'}
            </Text>
            <Text style={s.small}>
              {xp} XP · {count}/20 challenges completed
            </Text>
          </View>
        </View>
        <View
          style={{
            height: 7,
            backgroundColor: colors.border,
            borderRadius: 5,
            overflow: 'hidden',
          }}
        >
          <View
            style={{
              width: `${(xp % 200) / 2}%`,
              height: 7,
              backgroundColor: colors.accent,
            }}
          />
        </View>
        <Text style={s.small}>
          Self-reported club points · {200 - (xp % 200)} XP to next level
        </Text>
      </LinearGradient>
      <Text style={s.heading}>Make every frame count</Text>
      <Button
        title="Achievements"
        outline
        onPress={() => navigation.navigate('Achievements')}
      />
      <Chips
        values={['All', 'Strike', 'Spare', 'Accuracy', 'Score']}
        value={category}
        onChange={setCategory}
      />
      <ResponsiveGrid>
        {challenges
          .filter(c => category === 'All' || c.category === category)
          .map(c => (
            <View key={c.id} style={[s.card, s.pad]}>
              <View style={s.between}>
                <Target color={colors.accent} size={32} />
                <Text style={{ color: colors.accent }}>+{c.reward} XP</Text>
              </View>
              <Text style={s.small}>
                {c.category} challenge · {c.difficulty}
              </Text>
              <Text style={s.heading}>{c.name}</Text>
              <Text style={s.muted}>{c.objective}</Text>
              <Button
                title={
                  state.challenges[c.id] === 'completed'
                    ? '✓ Completed'
                    : 'Explore challenge →'
                }
                outline
                onPress={() => navigation.navigate('Challenge', { id: c.id })}
              />
            </View>
          ))}
      </ResponsiveGrid>
    </Page>
  );
}
export function ChallengeScreen({ navigation, route }: Props<'Challenge'>) {
  const { state, update } = useApp();
  const c = challenges.find(x => x.id === route.params.id)!;
  const status = state.challenges[c.id];
  return (
    <Page back="Challenges" onBack={() => navigation.goBack()}>
      <LinearGradient
        colors={[colors.selected, colors.surface]}
        style={[s.card, s.center, { padding: 50 }]}
      >
        <Target color={colors.accent} size={100} />
      </LinearGradient>
      <Text style={s.eyebrow}>
        {c.category.toUpperCase()} · {c.difficulty.toUpperCase()}
      </Text>
      <Text style={s.title}>{c.name}</Text>
      <Text style={s.heading}>{c.objective}</Text>
      <Text style={s.muted}>{c.description}</Text>
      <Text style={s.muted}>
        Start the challenge, play your game, then report completion yourself.
        Points reflect your personal progress.
      </Text>
      <View style={[s.card, s.pad, s.between]}>
        <Text style={s.text}>Reward</Text>
        <Text style={{ color: colors.accent }}>+{c.reward} XP</Text>
      </View>
      <Text style={s.muted}>
        Progress: {status === 'completed' ? 1 : 0} / 1 completed
      </Text>
      <Button
        title={
          status === 'completed'
            ? 'Completed ✓'
            : status === 'started'
            ? 'Mark as completed · Self-reported'
            : 'Start challenge'
        }
        disabled={status === 'completed'}
        onPress={() =>
          update(v => ({
            ...v,
            challenges: {
              ...v.challenges,
              [c.id]:
                v.challenges[c.id] === 'started'
                  ? 'completed'
                  : v.challenges[c.id] === 'completed'
                  ? 'completed'
                  : 'started',
            },
          }))
        }
      />
    </Page>
  );
}
export function AchievementsScreen({ navigation }: Props<'Achievements'>) {
  const { state } = useApp();
  const progress = state.challenges;
  const completed = Object.values(progress).filter(
    v => v === 'completed',
  ).length;
  const achievements = [
    [
      'First Strike',
      'Complete First Strike.',
      progress['challenge-1'] === 'completed',
    ],
    [
      'Spare Expert',
      'Complete Spare Master.',
      progress['challenge-8'] === 'completed',
    ],
    [
      'Accuracy Master',
      'Complete all five accuracy challenges.',
      challenges
        .filter(c => c.category === 'Accuracy')
        .every(c => progress[c.id] === 'completed'),
    ],
    ['Challenge Explorer', 'Complete five challenges.', completed >= 5],
    ['Perfect Strike Champion', 'Reach 2,000 XP.', totalXP(progress) >= 2000],
  ];
  return (
    <Page wide back="Challenges" onBack={() => navigation.goBack()}>
      <Text style={s.eyebrow}>ACHIEVEMENTS</Text>
      <Text style={s.title}>A little proof of your progress</Text>
      <ResponsiveGrid>
        {achievements.map(([title, description, unlocked]) => (
          <View
            key={String(title)}
            style={[
              s.card,
              s.pad,
              unlocked
                ? { backgroundColor: colors.selected, borderColor: colors.accent }
                : {},
            ]}
          >
            <Trophy size={35} color={unlocked ? colors.accent : colors.muted} />
            <Text style={s.heading}>{title}</Text>
            <Text style={s.muted}>{description}</Text>
            <Text style={s.eyebrow}>{unlocked ? 'UNLOCKED ✓' : 'LOCKED'}</Text>
          </View>
        ))}
      </ResponsiveGrid>
    </Page>
  );
}
