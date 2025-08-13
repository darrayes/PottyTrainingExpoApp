import { Timer } from '@/src/models';

export const generateDefaultTimers = (
  wakeUpTime: string,
  breakfastTime: string,
  lunchTime: string,
  dinnerTime: string,
  sleepTime: string
): Omit<Timer, 'id'>[] => {
  const timers: Omit<Timer, 'id'>[] = [
    {
      name: 'Post-Wake Up',
      startTime: wakeUpTime,
      endTime: addMinutes(wakeUpTime, 30),
      alarmTone: 'Beep',
      reminderEnabled: true,
    },
    {
      name: 'Post-Breakfast',
      startTime: breakfastTime,
      endTime: addMinutes(breakfastTime, 30),
      alarmTone: 'Beep',
      reminderEnabled: true,
    },
    {
      name: 'Post-Lunch',
      startTime: lunchTime,
      endTime: addMinutes(lunchTime, 30),
      alarmTone: 'Beep',
      reminderEnabled: true,
    },
    {
      name: 'Post-Dinner',
      startTime: dinnerTime,
      endTime: addMinutes(dinnerTime, 30),
      alarmTone: 'Beep',
      reminderEnabled: true,
    },
    {
      name: 'Before Bed',
      startTime: subtractMinutes(sleepTime, 30),
      endTime: sleepTime,
      alarmTone: 'Beep',
      reminderEnabled: true,
    },
  ];

  return timers;
};

// Helper function to add minutes to a time string (HH:MM)
const addMinutes = (time: string, minutes: number): string => {
  const [hours, mins] = time.split(':').map(Number);
  const totalMinutes = hours * 60 + mins + minutes;
  const newHours = Math.floor(totalMinutes / 60) % 24;
  const newMinutes = totalMinutes % 60;
  return `${newHours.toString().padStart(2, '0')}:${newMinutes.toString().padStart(2, '0')}`;
};

// Helper function to subtract minutes from a time string (HH:MM)
const subtractMinutes = (time: string, minutes: number): string => {
  const [hours, mins] = time.split(':').map(Number);
  const totalMinutes = hours * 60 + mins - minutes;
  const newHours = Math.floor((totalMinutes + 24 * 60) / 60) % 24;
  const newMinutes = (totalMinutes + 24 * 60) % 60;
  return `${newHours.toString().padStart(2, '0')}:${newMinutes.toString().padStart(2, '0')}`;
};