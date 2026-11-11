import { DoctorSlot } from '../types/doctor';

export interface DayOption {
  dateString: string; // YYYY-MM-DD
  dayName: string; // "Mon", "Tue"
  dayNumber: number; // 14
  monthName: string; // "Nov"
  isToday: boolean;
}

export function getUpcomingDays(count: number = 7): DayOption[] {
  const days: DayOption[] = [];
  const today = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;

    days.push({
      dateString,
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: d.getDate(),
      monthName: d.toLocaleDateString('en-US', { month: 'short' }),
      isToday: i === 0,
    });
  }

  return days;
}

export function generateSlotsForDoctor(
  _doctorId: string,
  hospitalId: string,
  hospitalName: string,
  dateString: string
): DoctorSlot[] {
  // Generate realistic morning, afternoon, evening slots
  const morningTimes = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:15 AM', '11:45 AM'];
  const afternoonTimes = ['01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:15 PM'];
  const eveningTimes = ['04:30 PM', '05:00 PM', '05:30 PM', '06:15 PM', '06:45 PM', '07:15 PM'];

  const slots: DoctorSlot[] = [];
  let tokenCounter = 1;

  // Use dateString + doctorId simple hash for deterministic availability
  const seed = (dateString + _doctorId).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

  morningTimes.forEach((time, idx) => {
    const isAvailable = (seed + idx * 7) % 5 !== 0;
    slots.push({
      id: `${dateString}-m-${idx}`,
      date: dateString,
      time,
      period: 'Morning',
      isAvailable,
      hospitalId,
      hospitalName,
      tokenNumber: tokenCounter++,
    });
  });

  afternoonTimes.forEach((time, idx) => {
    const isAvailable = (seed + idx * 11) % 4 !== 0;
    slots.push({
      id: `${dateString}-a-${idx}`,
      date: dateString,
      time,
      period: 'Afternoon',
      isAvailable,
      hospitalId,
      hospitalName,
      tokenNumber: tokenCounter++,
    });
  });

  eveningTimes.forEach((time, idx) => {
    const isAvailable = (seed + idx * 13) % 3 !== 0;
    slots.push({
      id: `${dateString}-e-${idx}`,
      date: dateString,
      time,
      period: 'Evening',
      isAvailable,
      hospitalId,
      hospitalName,
      tokenNumber: tokenCounter++,
    });
  });

  return slots;
}
