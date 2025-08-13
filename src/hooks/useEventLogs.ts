import { useState, useEffect } from 'react';
import { EventLog } from '@/src/models';
import { getEventLogs, saveEventLog } from '@/src/utils/StorageUtils';

export const useEventLogs = () => {
  const [eventLogs, setEventLogs] = useState<EventLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEventLogs();
  }, []);

  const loadEventLogs = async () => {
    try {
      setLoading(true);
      const logs = await getEventLogs();
      setEventLogs(logs);
    } catch (error) {
      console.error('Error loading event logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const addEventLog = async (log: Omit<EventLog, 'id' | 'timestamp'>) => {
    try {
      const newLog: EventLog = {
        ...log,
        id: Date.now().toString(),
        timestamp: new Date(),
      };
      
      await saveEventLog(newLog);
      setEventLogs(prev => [newLog, ...prev]);
      return newLog;
    } catch (error) {
      console.error('Error adding event log:', error);
      throw error;
    }
  };

  return {
    eventLogs,
    loading,
    addEventLog,
    refresh: loadEventLogs,
  };
};