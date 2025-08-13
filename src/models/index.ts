export interface EventLog {
  id: string;
  eventId: number;
  eventName: string;
  eventType: 'default' | 'custom';
  timestamp: Date;
  notes?: string;
}

export interface Timer {
  id: string;
  name: string;
  startTime: string; // HH:MM format
  endTime: string;   // HH:MM format
  alarmTone: string;
  reminderEnabled: boolean;
  reminderTime?: string; // Minutes before end time
}

export interface CustomEvent {
  id: string;
  name: string;
  color: string;
  category: 'Food-related' | 'Behavioral' | 'Other';
}

export interface DailySchedule {
  wakeUpTime: string;  // HH:MM format
  breakfastTime: string; // HH:MM format
  lunchTime: string;   // HH:MM format
  dinnerTime: string;  // HH:MM format
  sleepTime: string;   // HH:MM format
}

export interface Settings {
  quietHoursEnabled: boolean;
  quietHoursStart: string; // HH:MM format
  quietHoursEnd: string;   // HH:MM format
  driveSyncEnabled: boolean;
  driveFolder?: string;
  encryptionEnabled: boolean;
}