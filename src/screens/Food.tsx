import { ResponsiveGrid } from '../components/ResponsiveGrid';
import React, { useState } from 'react';
import {
  Image,
  Text,
  View,
  Pressable,
  useWindowDimensions,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import QRCode from 'react-native-qrcode-svg';
import { FlowParams } from '../navigation/types';
import { foods, lanes } from '../data/catalog';
import { foodImages } from '../data/images';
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
import { useApp, recordId, CartItem } from '../store/AppStore';
type Props<N extends keyof FlowParams> = NativeStackScreenProps<FlowParams, N>;
const foodFor = (id: string) => foods.find(f => f.id === id)!;
export const cartTotal = (items: CartItem[]) =>
  items.reduce(
    (sum, item) => sum + foodFor(item.foodId).price * item.quantity,
    0,
  );
export function FoodScreen({ navigation }: Props<'Home'>) {
  const { state, update } = useApp();
  const [category, setCategory] = useState('All'),
    [query, setQuery] = useState('');
  return (
    <Page wide>
      <Intro
        title="Perfect Strike food menu"
        description="Great food. Refreshing drinks. The perfect game-day pairing."
      />
      <View style={s.card}>
        <Image source={foodImages[0]} style={[s.hero, { height: 230 }]} />
        <View style={s.pad}>
          <Text style={s.eyebrow}>FUEL YOUR NEXT STRIKE</Text>
          <Text style={s.title}>Big flavors. Perfect Strike appetite.</Text>
        </View>
      </View>
      <Field
        label="Find your favorite"
        placeholder="Search food…"
        value={query}
        onChangeText={setQuery}
      />
      <View style={s.wrap}>
        <Button
          title={`Cart (${state.cart.reduce((n, i) => n + i.quantity, 0)})`}
          onPress={() => navigation.navigate('Cart')}
        />
        <Button
          title="My orders"
          outline
          onPress={() => navigation.navigate('Orders')}
        />
      </View>
      <Chips
        values={['All', 'Burgers', 'Pizza', 'Snacks', 'Drinks']}
        value={category}
        onChange={setCategory}
      />
      <Text style={s.heading}>Club favorites & fresh discoveries</Text>
      <ResponsiveGrid minWidth={155}>
        {foods
          .filter(
            f =>
              (category === 'All' || f.category === category) &&
              f.name.toLowerCase().includes(query.toLowerCase()),
          )
          .map(f => (
            <View key={f.id} style={s.card}>
              <Pressable
                onPress={() => navigation.navigate('Food', { id: f.id })}
              >
                <Image
                  source={foodImages[foods.indexOf(f)]}
                  style={{ width: '100%', height: 160 }}
                />
                <View style={s.pad}>
                  <Text style={{ color: colors.accent, fontSize: 12 }}>
                    {f.category}
                  </Text>
                  <Text style={[s.text, { fontWeight: '600', minHeight: 44 }]}>
                    {f.name}
                  </Text>
                </View>
              </Pressable>
              <View style={[s.pad, { paddingTop: 0 }]}>
                <Text style={s.text}>{f.price} credits</Text>
                <Button
                  title="+ Add"
                  onPress={async () => {
                    await update(v => {
                      const found = v.cart.find(
                        i => i.foodId === f.id && i.option === 'Standard',
                      );
                      return {
                        ...v,
                        cart: found
                          ? v.cart.map(i =>
                              i === found
                                ? {
                                    ...i,
                                    quantity: Math.min(99, i.quantity + 1),
                                  }
                                : i,
                            )
                          : [
                              ...v.cart,
                              { foodId: f.id, option: 'Standard', quantity: 1 },
                            ],
                      };
                    });
                  }}
                />
              </View>
            </View>
          ))}
      </ResponsiveGrid>
      {!foods.some(
        f =>
          (category === 'All' || f.category === category) &&
          f.name.toLowerCase().includes(query.toLowerCase()),
      ) && (
        <Empty
          title="No dishes found"
          description="Try another name or category."
        />
      )}
    </Page>
  );
}
export function FoodDetailScreen({ navigation, route }: Props<'Food'>) {
  const f = foodFor(route.params.id);
  const { update } = useApp();
  const [option, setOption] = useState('Standard'),
    [quantity, setQuantity] = useState(1);
  return (
    <Page back="Bowling Food" onBack={() => navigation.goBack()}>
      <Image
        source={foodImages[foods.indexOf(f)]}
        style={[s.hero, { height: 300, borderRadius: 16 }]}
      />
      <Text style={s.eyebrow}>{f.category.toUpperCase()}</Text>
      <Text style={s.title}>{f.name}</Text>
      <Text style={s.muted}>{f.description}</Text>
      <Text style={s.muted}>
        Portion: {f.portion}
        {'\n'}Ingredients: {f.ingredients}
        {'\n'}Allergens: {f.allergens}
      </Text>
      <Text style={s.heading}>{f.price} credits</Text>
      <Text style={s.text}>Make it yours</Text>
      <Chips
        values={
          f.category === 'Drinks'
            ? ['Standard', 'No ice']
            : ['Standard', 'No sauce']
        }
        value={option}
        onChange={setOption}
      />
      <Counter value={quantity} onChange={setQuantity} />
      <Button
        title={`Add to cart · ${f.price * quantity} credits`}
        onPress={async () => {
          await update(v => {
            const found = v.cart.find(
              i => i.foodId === f.id && i.option === option,
            );
            return {
              ...v,
              cart: found
                ? v.cart.map(i =>
                    i === found
                      ? { ...i, quantity: Math.min(99, i.quantity + quantity) }
                      : i,
                  )
                : [...v.cart, { foodId: f.id, option, quantity }],
            };
          });
          navigation.navigate('Cart');
        }}
      />
    </Page>
  );
}
export function CartScreen({ navigation }: Props<'Cart'>) {
  const { state, update } = useApp();
  return (
    <Page back="Bowling Food" onBack={() => navigation.popToTop()}>
      <Text style={s.eyebrow}>SHOPPING CART</Text>
      <Text style={s.title}>Your game-day favorites</Text>
      {!state.cart.length ? (
        <>
          <Empty
            title="Something delicious is missing."
            description="Add a little flavor to your next game."
          />
          <Button title="Browse menu" onPress={() => navigation.popToTop()} />
        </>
      ) : (
        <>
          {state.cart.map(item => {
            const f = foodFor(item.foodId);
            return (
              <View key={item.foodId + item.option} style={[s.card, s.pad]}>
                <View style={s.row}>
                  <Image
                    source={foodImages[foods.indexOf(f)]}
                    style={{ height: 76, width: 76, borderRadius: 12 }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={s.text}>{f.name}</Text>
                    <Text style={s.small}>
                      {item.option} · {f.price} credits each
                    </Text>
                  </View>
                </View>
                <Counter
                  value={item.quantity}
                  onChange={n => {
                    update(v => ({
                      ...v,
                      cart: v.cart.map(i =>
                        i.foodId === item.foodId && i.option === item.option
                          ? { ...i, quantity: n }
                          : i,
                      ),
                    })).catch(() =>
                      Alert.alert('Unable to save', 'Please try again.'),
                    );
                  }}
                />
                <Button
                  title="Remove"
                  outline
                  onPress={() =>
                    update(v => ({
                      ...v,
                      cart: v.cart.filter(
                        i =>
                          !(
                            i.foodId === item.foodId && i.option === item.option
                          ),
                      ),
                    }))
                  }
                />
              </View>
            );
          })}
          <Text style={s.heading}>Total · {cartTotal(state.cart)} credits</Text>
          <Text style={s.muted}>
            Saved on your device for pickup planning. This does not send an
            order to the restaurant.
          </Text>
          <Button
            title="Save order & generate QR"
            onPress={async () => {
              const id = recordId('RF');
              await update(v => {
                if (!v.cart.length) {
                  throw new Error('Empty');
                }
                return {
                  ...v,
                  orders: [
                    {
                      id,
                      items: v.cart,
                      total: cartTotal(v.cart),
                      createdAt: new Date().toISOString(),
                      cancelled: false,
                    },
                    ...v.orders,
                  ],
                  cart: [],
                };
              });
              navigation.replace('Receipt', { id, kind: 'order' });
            }}
          />
        </>
      )}
    </Page>
  );
}
export function OrdersScreen({ navigation }: Props<'Orders'>) {
  const { state, update } = useApp();
  return (
    <Page back="Bowling Food" onBack={() => navigation.popToTop()}>
      <Text style={s.eyebrow}>SAVED ON THIS DEVICE</Text>
      <Text style={s.title}>My orders</Text>
      {[false, true].map(history => (
        <View key={String(history)} style={s.section}>
          <Text style={s.heading}>{history ? 'History' : 'Active'} orders</Text>
          {state.orders
            .filter(o => o.cancelled === history)
            .map(o => (
              <View key={o.id} style={[s.card, s.pad]}>
                <Text style={s.heading}>Perfect Strike Restaurant</Text>
                <Text style={s.eyebrow}>
                  {o.cancelled ? 'CANCELLED' : 'SAVED'}
                </Text>
                <Text style={s.muted}>
                  {o.items
                    .map(
                      i =>
                        `${i.quantity} × ${foodFor(i.foodId).name} (${
                          i.option
                        })`,
                    )
                    .join(', ')}
                </Text>
                <Text style={s.small}>
                  {o.id} · {o.total} credits
                </Text>
                <Button
                  title="View QR code"
                  outline
                  onPress={() =>
                    navigation.navigate('Receipt', { id: o.id, kind: 'order' })
                  }
                />
                {!history && (
                  <Button
                    title="Cancel order"
                    outline
                    onPress={() =>
                      update(v => ({
                        ...v,
                        orders: v.orders.map(x =>
                          x.id === o.id ? { ...x, cancelled: true } : x,
                        ),
                      }))
                    }
                  />
                )}
              </View>
            ))}
          {!state.orders.some(o => o.cancelled === history) && (
            <Empty title={`No ${history ? 'history' : 'active'} orders yet.`} />
          )}
        </View>
      ))}
    </Page>
  );
}
export function ReceiptScreen({ navigation, route }: Props<'Receipt'>) {
  const { state } = useApp();
  const { kind, id } = route.params;
  const b = state.bookings.find(x => x.id === id),
    o = state.orders.find(x => x.id === id);
  const record = kind === 'booking' ? b : o;
  const { width } = useWindowDimensions();
  return (
    <Page
      back={kind === 'booking' ? 'Lane Booking' : 'Bowling Food'}
      onBack={() => navigation.popToTop()}
    >
      {!record ? (
        <Empty title="Record not found" />
      ) : (
        <>
          <View style={s.center}>
            <Text style={{ fontSize: 42, color: colors.accent }}>✓</Text>
            <Text style={s.eyebrow}>
              {record.cancelled ? 'CANCELLED' : 'SAVED ON THIS DEVICE'}
            </Text>
            <Text style={s.heading}>
              {kind === 'booking'
                ? 'Your lane is on the calendar'
                : 'Your favorites, all together'}
            </Text>
          </View>
          <View style={[s.card, s.pad, s.center]}>
            <Text style={s.eyebrow}>{id}</Text>
            <View
              style={{
                backgroundColor: 'white',
                padding: 16,
                borderRadius: 12,
              }}
            >
              <QRCode
                value={JSON.stringify({
                  version: 1,
                  type: kind,
                  id,
                  status: record.cancelled ? 'cancelled' : 'saved',
                  ...(kind === 'booking' && b
                    ? {
                        lane: b.laneId,
                        date: b.date,
                        time: b.time,
                        duration: b.duration,
                        players: b.players,
                      }
                    : {}),
                  total: record.total,
                })}
                size={Math.min(230, width - 116)}
              />
            </View>
            <Text style={s.heading}>
              {kind === 'booking'
                ? lanes.find(l => l.id === b?.laneId)?.name
                : 'Perfect Strike Restaurant'}
            </Text>
            {kind === 'booking' && b ? (
              <Text style={[s.muted, { textAlign: 'center' }]}>
                {b.date} · {b.time}
                {'\n'}
                {b.duration} minutes · {b.players} players
              </Text>
            ) : (
              o?.items.map(i => (
                <Text key={i.foodId + i.option} style={s.muted}>
                  {i.quantity} × {foodFor(i.foodId).name} ({i.option})
                </Text>
              ))
            )}
            <Text style={s.heading}>{record.total} credits</Text>
            <Text style={[s.small, { textAlign: 'center' }]}>
              This QR references a local record. Confirm availability and
              service with club staff.
            </Text>
          </View>
          <Button
            title={kind === 'booking' ? 'View my bookings' : 'View my orders'}
            onPress={() =>
              navigation.navigate(kind === 'booking' ? 'Bookings' : 'Orders')
            }
          />
        </>
      )}
    </Page>
  );
}
