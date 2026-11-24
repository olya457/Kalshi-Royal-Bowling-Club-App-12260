import { Booking } from '../store/AppStore';
export const localDate = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    '0',
  )}-${String(date.getDate()).padStart(2, '0')}`;
export const minutes = (time: string) =>
  Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
export function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const d = new Date(`${value}T12:00:00`);
  return !isNaN(d.getTime()) && localDate(d) === value;
}
export function available(
  bookings: Booking[],
  laneId: string,
  date: string,
  time: string,
  duration: number,
) {
  const start = minutes(time);
  return (
    validDate(date) &&
    new Date(`${date}T${time}:00`).getTime() > Date.now() &&
    start + duration <= 23 * 60 &&
    !bookings.some(
      b =>
        !b.cancelled &&
        b.laneId === laneId &&
        b.date === date &&
        start < minutes(b.time) + b.duration &&
        start + duration > minutes(b.time),
    )
  );
}
