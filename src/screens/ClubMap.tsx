import React, { useRef, useState } from 'react';
import {
  Image,
  PanResponder,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { MapPin } from 'lucide-react-native';
import { Button, Page, Intro, Chips } from '../components/UI';
import { images, laneImages } from '../data/images';
import { styles as s, colors } from '../theme';
const zones = [
  {
    name: 'Main Entrance',
    category: 'Services',
    x: 50,
    y: 91,
    description:
      'The main entrance and reception. Ask club staff for assistance.',
    image: images.entrance,
  },
  {
    name: 'Classic Bowling Zone',
    category: 'Bowling Lanes',
    x: 28,
    y: 30,
    description:
      'Traditional lanes with automatic scoring and comfortable seating.',
    image: laneImages[0],
  },
  {
    name: 'Neon Bowling Zone',
    category: 'Bowling Lanes',
    x: 50,
    y: 30,
    description: 'Illuminated lanes and glow bowling equipment.',
    image: laneImages[1],
  },
  {
    name: 'Perfect Strike VIP Zone',
    category: 'Bowling Lanes',
    x: 73,
    y: 30,
    description: 'Premium bowling and a private lounge.',
    image: laneImages[2],
  },
  {
    name: 'Perfect Strike Restaurant',
    category: 'Food & Drinks',
    x: 28,
    y: 65,
    description: 'Explore the food menu and collect your food at the counter.',
    image: images.lounge,
  },
  {
    name: 'Drinks Bar',
    category: 'Food & Drinks',
    x: 71,
    y: 66,
    description: 'Refreshments and drinks beside the lounge.',
    image: images.lounge,
  },
  {
    name: 'Equipment Counter',
    category: 'Services',
    x: 27,
    y: 80,
    description: 'Bowling shoes and equipment. Ask staff for your size.',
    image: laneImages[0],
  },
  {
    name: 'Tournament Arena',
    category: 'Bowling Lanes',
    x: 50,
    y: 48,
    description: 'The competition floor for Perfect Strike club events.',
    image: laneImages[0],
  },
  {
    name: 'Emergency Exit',
    category: 'Safety',
    x: 85,
    y: 12,
    description: 'Keep the exit clear. Follow the venue’s posted safety signs.',
    image: images.exterior,
  },
];
export function ClubMapScreen() {
  const scrollRef = useRef<ScrollView>(null);
  const [category, setCategory] = useState('All'),
    [selected, setSelected] = useState(0),
    [zoom, setZoom] = useState(1),
    [pan, setPan] = useState({ x: 0, y: 0 });
  const origin = useRef(pan);
  const responder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) + Math.abs(g.dy) > 8,
      onPanResponderGrant: () => {},
      onPanResponderMove: (_, g) =>
        setPan({
          x: Math.max(-180, Math.min(180, origin.current.x + g.dx)),
          y: Math.max(-220, Math.min(220, origin.current.y + g.dy)),
        }),
      onPanResponderRelease: (_, g) => {
        origin.current = {
          x: Math.max(-180, Math.min(180, origin.current.x + g.dx)),
          y: Math.max(-220, Math.min(220, origin.current.y + g.dy)),
        };
      },
    }),
  ).current;
  const reset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    origin.current = { x: 0, y: 0 };
  };
  const zone = zones[selected];
  return (
    <Page scrollRef={scrollRef}>
      <Intro
        title="Explore Perfect Strike Club"
        description="Your guide to every corner of the club. No GPS needed."
      />
      <Chips
        values={['All', 'Bowling Lanes', 'Food & Drinks', 'Services']}
        value={category}
        onChange={setCategory}
      />
      <View style={[s.card, { height: 440 }]}>
        <View
          style={{ flex: 1, overflow: 'hidden' }}
          {...responder.panHandlers}
        >
          <View
            style={{
              height: 350,
              width: 197,
              alignSelf: 'center',
              transform: [
                { translateX: pan.x },
                { translateY: pan.y },
                { scale: zoom },
              ],
            }}
          >
            <Image
              source={images.map}
              resizeMode="contain"
              style={{ width: '100%', height: '100%' }}
            />
            {zones
              .filter(
                z =>
                  category === 'All' ||
                  z.category === category ||
                  z.category === 'Safety',
              )
              .map(z => (
                <Pressable
                  key={z.name}
                  accessibilityRole="button"
                  accessibilityLabel={z.name}
                  onPress={() => setSelected(zones.indexOf(z))}
                  style={{
                    position: 'absolute',
                    left: `${z.x - 5}%`,
                    top: `${z.y - 5}%`,
                    height: 36,
                    width: 36,
                    borderRadius: 18,
                    backgroundColor:
                      zone.name === z.name ? colors.accent : colors.selected,
                    borderWidth: 1,
                    borderColor: colors.accent,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MapPin
                    size={18}
                    color={zone.name === z.name ? colors.onAccent : 'white'}
                  />
                </Pressable>
              ))}
          </View>
        </View>
        <View style={[s.row, { padding: 12, justifyContent: 'flex-end' }]}>
          <Button
            title="+"
            outline
            disabled={zoom >= 2.5}
            onPress={() => setZoom(v => Math.min(2.5, v + 0.25))}
          />
          <Button
            title="−"
            outline
            disabled={zoom <= 0.75}
            onPress={() => setZoom(v => Math.max(0.75, v - 0.25))}
          />
          <Button title="Reset" outline onPress={reset} />
        </View>
      </View>
      <Chips
        values={zones
          .filter(
            z =>
              category === 'All' ||
              z.category === category ||
              z.category === 'Safety',
          )
          .map(z => z.name)}
        value={zone.name}
        onChange={v => setSelected(zones.findIndex(z => z.name === v))}
      />
      <View style={s.card}>
        <Image source={zone.image} style={s.hero} />
        <View style={s.pad}>
          <Text style={s.eyebrow}>
            ZONE {String(selected + 1).padStart(2, '0')} · GROUND FLOOR
          </Text>
          <Text style={s.title}>{zone.name}</Text>
          <Text style={s.muted}>{zone.description}</Text>
          <Button
            title="View on map"
            onPress={() => {
              setCategory('All');
              reset();
              scrollRef.current?.scrollTo({ y: 170, animated: true });
            }}
          />
        </View>
      </View>
      <Text style={s.small}>
        Indoor guide · Drag to pan and use controls to zoom. Safety markers
        remain visible in every category.
      </Text>
    </Page>
  );
}
