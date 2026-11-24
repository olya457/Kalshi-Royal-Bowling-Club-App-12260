import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import LinearGradient from '../components/Gradient';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../data/images';
import { Button } from '../components/UI';
import { styles as s, colors } from '../theme';
import { Entrance } from '../components/Motion';
import { useApp } from '../store/AppStore';
const html = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;background:transparent;overflow:hidden}.track{margin:18px auto;width:128px;height:4px;border-radius:4px;background:#1d4540;overflow:hidden}.fill{height:100%;background:#00dcad;transform-origin:left;animation:load 4s linear forwards}@keyframes load{from{transform:scaleX(0)}to{transform:scaleX(1)}}@media(prefers-reduced-motion:reduce){.fill{animation:none}}</style></head><body><div class="track"><div class="fill"></div></div><script>setTimeout(function(){window.ReactNativeWebView.postMessage('finished')},4000)</script></body></html>`;
export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const { width, height } = useWindowDimensions();
  const done = useRef(false);
  const finish = () => {
    if (!done.current) {
      done.current = true;
      onFinish();
    }
  };
  useEffect(() => {
    const timer = setTimeout(finish, 6500);
    return () => clearTimeout(timer);
  });
  return (
    <ImageBackground source={images.splash} style={s.page}>
      <LinearGradient
        colors={['#00000022', '#07101455', '#070f13ee']}
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
        }}
      >
        <Image
          source={images.logo}
          style={{
            width: Math.min(width - 32, height * 0.5, 370),
            height: Math.min(width - 32, height * 0.5, 370),
            borderRadius: 28,
            marginTop: height < 500 ? -100 : height * 0.02,
          }}
        />
        <View
          style={{
            position: 'absolute',
            bottom: Math.max(30, height * 0.05),
            left: 20,
            right: 20,
            alignItems: 'center',
          }}
        >
          <Text style={[s.heading, { letterSpacing: 3, textAlign: 'center' }]}>
            ROYAL BOWLING CLUB
          </Text>
          <WebView
            source={{ html }}
            originWhitelist={['*']}
            scrollEnabled={false}
            onMessage={e => {
              if (e.nativeEvent.data === 'finished') {
                finish();
              }
            }}
            onError={finish}
            style={{ width: 180, height: 42, backgroundColor: 'transparent' }}
            containerStyle={{ flex: 0, height: 42 }}
          />
          <Text style={s.small}>Organized by Kalshi</Text>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}
const slides = [
  {
    image: images.entrance,
    tag: 'YOUR NEXT GREAT NIGHT',
    title: 'Welcome to Royal Bowling',
    description:
      'Discover a premium bowling club with modern lanes, exciting challenges, delicious food, and exclusive entertainment.',
  },
  {
    image: images.lounge,
    tag: 'PLAY. EAT. ENJOY.',
    title: 'Everything in One Place',
    description:
      'Choose your favorite bowling lane, explore the club restaurant, and keep your bookings and orders together on your device.',
  },
  {
    image: images.exterior,
    tag: 'MAKE EVERY FRAME COUNT',
    title: 'More Than Bowling',
    description:
      'Complete bowling challenges, explore the club map, and discover exciting tournaments at Royal Bowling Club.',
  },
];
export function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const { update } = useApp();
  const { height, width } = useWindowDimensions();
  const split = width >= 760 && width > height;
  const slide = slides[index];
  const finish = () => update(v => ({ ...v, onboarded: true }));
  return (
    <SafeAreaView style={s.page}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Entrance
          key={index}
          style={{ flex: 1, flexDirection: split ? 'row' : 'column' }}
        >
          <ImageBackground
            source={slide.image}
            style={{
              height: split
                ? undefined
                : Math.min(440, height * (height < 700 ? 0.32 : 0.48)),
              width: split ? '44%' : '100%',
              minHeight: split ? height - 50 : undefined,
            }}
          >
            <LinearGradient
              colors={['#00000055', '#070f1300', '#070f13']}
              style={{ flex: 1, padding: 24, justifyContent: 'space-between' }}
            >
              <View style={s.between}>
                <Text style={[s.text, { fontSize: 11, letterSpacing: 2 }]}>
                  ♜ ROYAL BOWLING CLUB
                </Text>
                <Button title="×" outline onPress={finish} />
              </View>
              <Text style={[s.eyebrow, { letterSpacing: 1 }]}>{slide.tag}</Text>
            </LinearGradient>
          </ImageBackground>
          <View
            style={[
              s.content,
              {
                padding: height < 700 ? 20 : 28,
                width: split ? '56%' : '100%',
                alignSelf: split ? 'stretch' : 'center',
                flex: 1,
                gap: height < 700 ? 18 : 25,
              },
            ]}
          >
            <View style={s.between}>
              <View style={s.row}>
                {slides.map((_, i) => (
                  <View
                    key={i}
                    style={{
                      height: 5,
                      width: i === index ? 32 : 12,
                      borderRadius: 4,
                      backgroundColor:
                        i === index ? colors.green : colors.border,
                    }}
                  />
                ))}
              </View>
              <Text style={s.small}>0{index + 1} / 03</Text>
            </View>
            <Text
              style={[
                s.title,
                {
                  fontSize: height < 700 ? 30 : 34,
                  lineHeight: height < 700 ? 36 : 40,
                },
              ]}
            >
              {slide.title}
            </Text>
            <Text style={s.muted}>{slide.description}</Text>
            <View style={[s.row, { marginTop: 'auto' }]}>
              {index > 0 && (
                <Button
                  title="‹"
                  outline
                  onPress={() => setIndex(v => v - 1)}
                />
              )}
              <View style={{ flex: 1 }}>
                <Button
                  title={index === 2 ? 'Get Started  →' : 'Next  →'}
                  onPress={index === 2 ? finish : () => setIndex(v => v + 1)}
                />
              </View>
            </View>
            <Text style={[s.small, { textAlign: 'center' }]}>
              Organized by Kalshi{'\n'}Independent club concept · No account
              needed
            </Text>
          </View>
        </Entrance>
      </ScrollView>
    </SafeAreaView>
  );
}
