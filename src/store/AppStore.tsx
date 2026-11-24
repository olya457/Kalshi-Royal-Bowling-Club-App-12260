import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
export type Booking = {
  id: string;
  laneId: string;
  date: string;
  time: string;
  duration: number;
  players: number;
  total: number;
  cancelled: boolean;
};
export type CartItem = { foodId: string; option: string; quantity: number };
export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  createdAt: string;
  cancelled: boolean;
};
export type State = {
  onboarded: boolean;
  savedResources: string[];
  readResources: string[];
  bookings: Booking[];
  cart: CartItem[];
  orders: Order[];
  challenges: Record<string, 'started' | 'completed'>;
  registrations: Record<string, string>;
};
const initial: State = {
  onboarded: false,
  savedResources: [],
  readResources: [],
  bookings: [],
  cart: [],
  orders: [],
  challenges: {},
  registrations: {},
};
const Context = createContext<{
  state: State;
  ready: boolean;
  error: string;
  update: (fn: (s: State) => State) => Promise<void>;
}>({ state: initial, ready: false, error: '', update: async () => {} });
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(initial),
    [ready, setReady] = useState(false),
    [error, setError] = useState('');
  const ref = useRef(initial);
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    AsyncStorage.getItem('royal-bowling-v1')
      .then(raw => {
        if (raw) {
          const saved = JSON.parse(raw);
          ref.current = { ...initial, ...saved };
          setState(ref.current);
        }
      })
      .catch(() =>
        setError('Could not load saved data. Please restart the app.'),
      )
      .finally(() => setReady(true));
  }, []);
  const update = (fn: (s: State) => State) => {
    const task = queue.current.then(async () => {
      const next = fn(ref.current);
      await AsyncStorage.setItem('royal-bowling-v1', JSON.stringify(next));
      ref.current = next;
      setState(next);
    });
    queue.current = task.catch(() => {});
    return task;
  };
  return (
    <Context.Provider value={{ state, ready, error, update }}>
      {children}
    </Context.Provider>
  );
}
export const useApp = () => useContext(Context);
export const recordId = (prefix: string) =>
  `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 7)
    .toUpperCase()}`;
