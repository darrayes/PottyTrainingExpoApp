import { useState, useEffect } from 'react';
import { Timer } from '@/src/models';
import { getTimers, saveTimer, updateTimer, deleteTimer } from '@/src/utils/StorageUtils';

export const useTimers = () => {
  const [timers, setTimers] = useState<Timer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTimers();
  }, []);

  const loadTimers = async () => {
    try {
      setLoading(true);
      const timerList = await getTimers();
      setTimers(timerList);
    } catch (error) {
      console.error('Error loading timers:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTimer = async (timer: Omit<Timer, 'id'>) => {
    try {
      const newTimer: Timer = {
        ...timer,
        id: Date.now().toString(),
      };
      
      await saveTimer(newTimer);
      setTimers(prev => [...prev, newTimer]);
      return newTimer;
    } catch (error) {
      console.error('Error adding timer:', error);
      throw error;
    }
  };

  const updateTimerItem = async (updatedTimer: Timer) => {
    try {
      await updateTimer(updatedTimer);
      setTimers(prev => 
        prev.map(timer => 
          timer.id === updatedTimer.id ? updatedTimer : timer
        )
      );
      return updatedTimer;
    } catch (error) {
      console.error('Error updating timer:', error);
      throw error;
    }
  };

  const removeTimer = async (id: string) => {
    try {
      await deleteTimer(id);
      setTimers(prev => prev.filter(timer => timer.id !== id));
    } catch (error) {
      console.error('Error deleting timer:', error);
      throw error;
    }
  };

  return {
    timers,
    loading,
    addTimer,
    updateTimer: updateTimerItem,
    removeTimer,
    refresh: loadTimers,
  };
};