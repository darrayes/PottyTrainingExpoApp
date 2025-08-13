import { useState, useEffect } from 'react';
import { CustomEvent } from '@/src/models';
import { getCustomEvents, saveCustomEvent, updateCustomEvent, deleteCustomEvent } from '@/src/utils/StorageUtils';

export const useCustomEvents = () => {
  const [customEvents, setCustomEvents] = useState<CustomEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCustomEvents();
  }, []);

  const loadCustomEvents = async () => {
    try {
      setLoading(true);
      const events = await getCustomEvents();
      setCustomEvents(events);
    } catch (error) {
      console.error('Error loading custom events:', error);
    } finally {
      setLoading(false);
    }
  };

  const addCustomEvent = async (event: Omit<CustomEvent, 'id'>) => {
    try {
      const newEvent: CustomEvent = {
        ...event,
        id: Date.now().toString(),
      };
      
      await saveCustomEvent(newEvent);
      setCustomEvents(prev => [...prev, newEvent]);
      return newEvent;
    } catch (error) {
      console.error('Error adding custom event:', error);
      throw error;
    }
  };

  const updateCustomEventItem = async (updatedEvent: CustomEvent) => {
    try {
      await updateCustomEvent(updatedEvent);
      setCustomEvents(prev => 
        prev.map(event => 
          event.id === updatedEvent.id ? updatedEvent : event
        )
      );
      return updatedEvent;
    } catch (error) {
      console.error('Error updating custom event:', error);
      throw error;
    }
  };

  const removeCustomEvent = async (id: string) => {
    try {
      await deleteCustomEvent(id);
      setCustomEvents(prev => prev.filter(event => event.id !== id));
    } catch (error) {
      console.error('Error deleting custom event:', error);
      throw error;
    }
  };

  return {
    customEvents,
    loading,
    addCustomEvent,
    updateCustomEvent: updateCustomEventItem,
    removeCustomEvent,
    refresh: loadCustomEvents,
  };
};