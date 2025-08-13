import AsyncStorage from '@react-native-async-storage/async-storage';
import { EventLog, Timer, CustomEvent, DailySchedule, Settings } from '@/src/models';

const STORAGE_KEYS = {
  EVENT_LOGS: 'event_logs',
  TIMERS: 'timers',
  CUSTOM_EVENTS: 'custom_events',
  DAILY_SCHEDULE: 'daily_schedule',
  SETTINGS: 'settings',
  ONBOARDING_COMPLETED: 'onboarding_completed',
};

// Event Logs
export const saveEventLog = async (log: EventLog): Promise<void> => {
  try {
    const existingLogs = await getEventLogs();
    const updatedLogs = [...existingLogs, log];
    await AsyncStorage.setItem(STORAGE_KEYS.EVENT_LOGS, JSON.stringify(updatedLogs));
  } catch (error) {
    console.error('Error saving event log:', error);
  }
};

export const getEventLogs = async (): Promise<EventLog[]> => {
  try {
    const logs = await AsyncStorage.getItem(STORAGE_KEYS.EVENT_LOGS);
    return logs ? JSON.parse(logs) : [];
  } catch (error) {
    console.error('Error getting event logs:', error);
    return [];
  }
};

export const deleteEventLog = async (id: string): Promise<void> => {
  try {
    const logs = await getEventLogs();
    const updatedLogs = logs.filter(log => log.id !== id);
    await AsyncStorage.setItem(STORAGE_KEYS.EVENT_LOGS, JSON.stringify(updatedLogs));
  } catch (error) {
    console.error('Error deleting event log:', error);
  }
};

// Timers
export const saveTimer = async (timer: Timer): Promise<void> => {
  try {
    const existingTimers = await getTimers();
    const updatedTimers = [...existingTimers, timer];
    await AsyncStorage.setItem(STORAGE_KEYS.TIMERS, JSON.stringify(updatedTimers));
  } catch (error) {
    console.error('Error saving timer:', error);
  }
};

export const getTimers = async (): Promise<Timer[]> => {
  try {
    const timers = await AsyncStorage.getItem(STORAGE_KEYS.TIMERS);
    return timers ? JSON.parse(timers) : [];
  } catch (error) {
    console.error('Error getting timers:', error);
    return [];
  }
};

export const updateTimer = async (updatedTimer: Timer): Promise<void> => {
  try {
    const timers = await getTimers();
    const updatedTimers = timers.map(timer => 
      timer.id === updatedTimer.id ? updatedTimer : timer
    );
    await AsyncStorage.setItem(STORAGE_KEYS.TIMERS, JSON.stringify(updatedTimers));
  } catch (error) {
    console.error('Error updating timer:', error);
  }
};

export const deleteTimer = async (id: string): Promise<void> => {
  try {
    const timers = await getTimers();
    const updatedTimers = timers.filter(timer => timer.id !== id);
    await AsyncStorage.setItem(STORAGE_KEYS.TIMERS, JSON.stringify(updatedTimers));
  } catch (error) {
    console.error('Error deleting timer:', error);
  }
};

// Custom Events
export const saveCustomEvent = async (event: CustomEvent): Promise<void> => {
  try {
    const existingEvents = await getCustomEvents();
    const updatedEvents = [...existingEvents, event];
    await AsyncStorage.setItem(STORAGE_KEYS.CUSTOM_EVENTS, JSON.stringify(updatedEvents));
  } catch (error) {
    console.error('Error saving custom event:', error);
  }
};

export const getCustomEvents = async (): Promise<CustomEvent[]> => {
  try {
    const events = await AsyncStorage.getItem(STORAGE_KEYS.CUSTOM_EVENTS);
    return events ? JSON.parse(events) : [];
  } catch (error) {
    console.error('Error getting custom events:', error);
    return [];
  }
};

export const updateCustomEvent = async (updatedEvent: CustomEvent): Promise<void> => {
  try {
    const events = await getCustomEvents();
    const updatedEvents = events.map(event => 
      event.id === updatedEvent.id ? updatedEvent : event
    );
    await AsyncStorage.setItem(STORAGE_KEYS.CUSTOM_EVENTS, JSON.stringify(updatedEvents));
  } catch (error) {
    console.error('Error updating custom event:', error);
  }
};

export const deleteCustomEvent = async (id: string): Promise<void> => {
  try {
    const events = await getCustomEvents();
    const updatedEvents = events.filter(event => event.id !== id);
    await AsyncStorage.setItem(STORAGE_KEYS.CUSTOM_EVENTS, JSON.stringify(updatedEvents));
  } catch (error) {
    console.error('Error deleting custom event:', error);
  }
};

// Daily Schedule
export const saveDailySchedule = async (schedule: DailySchedule): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.DAILY_SCHEDULE, JSON.stringify(schedule));
  } catch (error) {
    console.error('Error saving daily schedule:', error);
  }
};

export const getDailySchedule = async (): Promise<DailySchedule | null> => {
  try {
    const schedule = await AsyncStorage.getItem(STORAGE_KEYS.DAILY_SCHEDULE);
    return schedule ? JSON.parse(schedule) : null;
  } catch (error) {
    console.error('Error getting daily schedule:', error);
    return null;
  }
};

// Settings
export const saveSettings = async (settings: Settings): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
  }
};

export const getSettings = async (): Promise<Settings | null> => {
  try {
    const settings = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
    return settings ? JSON.parse(settings) : null;
  } catch (error) {
    console.error('Error getting settings:', error);
    return null;
  }
};

// Onboarding Status
export const setOnboardingCompleted = async (completed: boolean): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETED, JSON.stringify(completed));
  } catch (error) {
    console.error('Error setting onboarding status:', error);
  }
};

export const isOnboardingCompleted = async (): Promise<boolean> => {
  try {
    const completed = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETED);
    return completed ? JSON.parse(completed) : false;
  } catch (error) {
    console.error('Error getting onboarding status:', error);
    return false;
  }
};

// Clear all data (for testing purposes)
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
  } catch (error) {
    console.error('Error clearing all data:', error);
  }
};