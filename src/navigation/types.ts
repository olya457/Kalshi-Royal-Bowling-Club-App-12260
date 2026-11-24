export type FlowParams = {
  Home: undefined;
  Resource: { id: string };
  Lane: { id: string };
  Reserve: { id: string };
  Bookings: undefined;
  Receipt: { id: string; kind: 'booking' | 'order' };
  Food: { id: string };
  Cart: undefined;
  Orders: undefined;
  Challenge: { id: string };
  Achievements: undefined;
  Tournament: { id: string };
};
