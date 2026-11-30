import React, { useState } from 'react';
import { Alert, Image, Linking, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BookOpen, Play, BookmarkCheck } from 'lucide-react-native';
import { FlowParams } from '../navigation/types';
import { learningResources, filterResources } from '../data/learning';
import { laneImages } from '../data/images';
import { Button, Chips, Empty, Field, Intro, Page } from '../components/UI';
import { ResponsiveGrid } from '../components/ResponsiveGrid';
import { styles as s, colors } from '../theme';
import { useApp } from '../store/AppStore';
type Props<N extends keyof FlowParams> = NativeStackScreenProps<FlowParams, N>;
export function LearnScreen({ navigation }: Props<'Home'>) {
  const [query, setQuery] = useState(''),
    [kind, setKind] = useState('All'),
    [collection, setCollection] = useState('All resources');
  const { state } = useApp();
  const resources = filterResources(
    query,
    kind,
    collection === 'Saved',
    state.savedResources,
  );
  return (
    <Page wide>
      <Intro
        title="A better game starts here"
        description="English-language articles and coaching videos. Learn a skill, then bring it to your lane."
      />
      <View style={[s.card, s.pad]}>
        <View style={s.row}>
          <BookOpen size={30} color={colors.accent} />
          <Text style={s.heading}>Perfect Strike learning club</Text>
        </View>
        <Text style={s.muted}>
          {state.readResources.length} explored · {state.savedResources.length}{' '}
          saved for later
        </Text>
      </View>
      <Field
        label="Find a lesson"
        placeholder="Search technique, scoring, equipment…"
        value={query}
        onChangeText={setQuery}
      />
      <Chips
        values={['All', 'Article', 'Video']}
        value={kind}
        onChange={setKind}
      />
      <Chips
        values={['All resources', 'Saved']}
        value={collection}
        onChange={setCollection}
      />
      <ResponsiveGrid>
        {resources.map(resource => (
          <View key={resource.id} style={s.card}>
            <Image source={laneImages[resource.image]} style={s.hero} />
            <View style={s.pad}>
              <View style={s.between}>
                <Text style={s.eyebrow}>
                  {resource.kind.toUpperCase()} · ENGLISH
                </Text>
                {resource.kind === 'Video' ? (
                  <Play color={colors.accent} size={20} />
                ) : (
                  <BookOpen color={colors.accent} size={20} />
                )}
              </View>
              <Text style={s.heading}>{resource.title}</Text>
              <Text style={s.muted}>{resource.description}</Text>
              <Text style={s.small}>
                {resource.publisher} · {resource.topic}
              </Text>
              {state.savedResources.includes(resource.id) && (
                <BookmarkCheck color={colors.accent} size={19} />
              )}
              <Button
                title={
                  state.readResources.includes(resource.id)
                    ? 'Explore again →'
                    : 'Explore resource →'
                }
                onPress={() =>
                  navigation.navigate('Resource', { id: resource.id })
                }
              />
            </View>
          </View>
        ))}
      </ResponsiveGrid>
      {resources.length === 0 && (
        <Empty
          title={
            collection === 'Saved'
              ? 'No saved resources match'
              : 'No lessons found'
          }
          description="Try another search or save a resource from its detail page."
        />
      )}
      <Text style={s.small}>
        Articles and videos open on the publisher’s website. Internet access is
        required; bookmarks are stored on this device.
      </Text>
    </Page>
  );
}
export function ResourceScreen({ route, navigation }: Props<'Resource'>) {
  const { state, update } = useApp();
  const resource = learningResources.find(r => r.id === route.params.id);
  if (!resource) {
    return (
      <Page back="Learn" onBack={() => navigation.goBack()}>
        <Empty title="Resource not found" />
      </Page>
    );
  }
  const saved = state.savedResources.includes(resource.id),
    read = state.readResources.includes(resource.id);
  return (
    <Page back="Learn" onBack={() => navigation.goBack()}>
      <Image
        source={laneImages[resource.image]}
        style={[s.hero, { borderRadius: 18 }]}
      />
      <Text style={s.eyebrow}>
        {resource.kind.toUpperCase()} · {resource.topic.toUpperCase()} · ENGLISH
      </Text>
      <Text style={s.title}>{resource.title}</Text>
      <Text style={s.muted}>{resource.description}</Text>
      <View style={[s.card, s.pad]}>
        <Text style={s.heading}>Inside this resource</Text>
        {resource.highlights.map(t => (
          <Text key={t} style={s.muted}>
            ✓ {t}
          </Text>
        ))}
      </View>
      <Text style={s.small}>
        Source: {resource.publisher}
        {'\n'}
        {resource.url}
      </Text>
      <Button
        title={
          resource.kind === 'Video'
            ? 'Watch in browser ↗'
            : 'Read on publisher’s website ↗'
        }
        onPress={async () => {
          try {
            await Linking.openURL(resource.url);
          } catch {
            Alert.alert(
              'Could not open this resource',
              'Check your internet connection and try again.',
            );
          }
        }}
      />
      <Button
        title={saved ? 'Remove bookmark' : 'Save for later'}
        outline
        onPress={() =>
          update(v => ({
            ...v,
            savedResources: v.savedResources.includes(resource.id)
              ? v.savedResources.filter(id => id !== resource.id)
              : [...v.savedResources, resource.id],
          }))
        }
      />
      <Button
        title={read ? 'Explored ✓ · Mark unread' : 'Mark as explored'}
        outline
        onPress={() =>
          update(v => ({
            ...v,
            readResources: v.readResources.includes(resource.id)
              ? v.readResources.filter(id => id !== resource.id)
              : [...v.readResources, resource.id],
          }))
        }
      />
    </Page>
  );
}
