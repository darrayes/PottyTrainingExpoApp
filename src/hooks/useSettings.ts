import { useState, useEffect } from 'react';
import { Settings, DailySchedule } from '@/src/models';
import { getSettings, saveSettings, getDailySchedule, saveDailySchedule } from '@/src/utils/StorageUtils';

export const useSettings = () => {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [dailySchedule, setDailySchedule] = useState<DailySchedule | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const savedSettings = await getSettings();
      const savedSchedule = await getDailySchedule();
      
      setSettings(savedSettings || {
        quietHoursEnabled: false,
        quietHoursStart: '22:00',
        quietHoursEnd: '07:00',
        driveSyncEnabled: false,
        encryptionEnabled: true,
      });
      
      setDailySchedule(savedSchedule || {
        wakeUpTime: '07:00',
        breakfastTime: '08:00',
        lunchTime: '12:00',
        dinnerTime: '18:00',
        sleepTime: '21:00',
      });
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSettings = async (updatedSettings: Settings) => {
    try {
      await saveSettings(updatedSettings);
      setSettings(updatedSettings);
      return updatedSettings;
    } catch (error) {
      console.error('Error updating settings:', error);
      throw error;
    }
  };

  const updateDailySchedule = async (updatedSchedule: DailySchedule) => {
    try {
      await saveDailySchedule(updatedSchedule);
      setDailySchedule(updatedSchedule);
      return updatedSchedule;
    } catch (error) {
      console.error('Error updating daily schedule:', error);
      throw error;
    }
  };

  return {
    settings,
    dailySchedule,
    loading,
    updateSettings,
    updateDailySchedule,
    refresh: loadSettings,
  };
};