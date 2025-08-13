import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, TextInput, ScrollView, Modal } from 'react-native';
import { useCustomEvents } from '@/src/hooks/useCustomEvents';
import { useEventLogs } from '@/src/hooks/useEventLogs';
import { CustomEvent } from '@/src/models';

export default function EventLoggingScreen() {
  const { customEvents, addCustomEvent } = useCustomEvents();
  const { addEventLog } = useEventLogs();
  
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [notes, setNotes] = useState('');
  const [showCustomEventModal, setShowCustomEventModal] = useState(false);
  const [customEventName, setCustomEventName] = useState('');
  const [customEventColor, setCustomEventColor] = useState('#4CAF50');

  // Default events as per FSD
  const defaultEvents = [
    { id: 1, name: 'Pee Success', icon: 'check', color: '#4CAF50' },
    { id: 2, name: 'Poop Success', icon: 'check', color: '#2196F3' },
    { id: 3, name: 'Pee Accident', icon: 'times', color: '#F44336' },
    { id: 4, name: 'Poop Accident', icon: 'times', color: '#FF9800' },
    { id: 5, name: 'Drank Fluids', icon: 'glass', color: '#9C27B0' },
    { id: 6, name: 'Ate Meal', icon: 'cutlery', color: '#FFC107' },
  ];

  const handleEventSelect = (event: any) => {
    setSelectedEvent(event);
  };

  const handleSaveLog = async () => {
    if (selectedEvent) {
      try {
        await addEventLog({
          eventId: selectedEvent.id,
          eventName: selectedEvent.name,
          eventType: selectedEvent.id < 100 ? 'default' : 'custom',
          notes: notes || undefined,
        });
        
        // Reset form
        setSelectedEvent(null);
        setNotes('');
      } catch (error) {
        console.error('Error saving log:', error);
      }
    }
  };

  const handleAddCustomEvent = async () => {
    if (customEventName) {
      try {
        await addCustomEvent({
          name: customEventName,
          color: customEventColor,
          category: 'Other',
        });
        setCustomEventName('');
        setShowCustomEventModal(false);
      } catch (error) {
        console.error('Error adding custom event:', error);
      }
    }
  };

  const allEvents = [...defaultEvents, ...customEvents];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Log Event</Text>
      
      <View style={styles.eventsSection}>
        <Text style={styles.sectionTitle}>Select Event</Text>
        <View style={styles.eventsGrid}>
          {allEvents.map((event: any) => (
            <TouchableOpacity
              key={event.id}
              style={[
                styles.eventButton, 
                { backgroundColor: event.color },
                selectedEvent?.id === event.id && styles.selectedEvent
              ]}
              onPress={() => handleEventSelect(event)}
            >
              <Text style={styles.eventButtonText}>{event.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.customEventSection}>
        <TouchableOpacity 
          style={styles.customEventButton}
          onPress={() => setShowCustomEventModal(true)}
        >
          <Text style={styles.customEventButtonText}>+ Add Custom Event</Text>
        </TouchableOpacity>
      </View>

      {selectedEvent && (
        <View style={styles.logDetailsSection}>
          <Text style={styles.sectionTitle}>Add Details</Text>
          
          <View style={styles.notesContainer}>
            <Text style={styles.label}>Notes (Optional)</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Add any additional notes..."
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
            />
          </View>
          
          <TouchableOpacity style={styles.saveButton} onPress={handleSaveLog}>
            <Text style={styles.saveButtonText}>Save Log</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={showCustomEventModal}
        onRequestClose={() => setShowCustomEventModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Custom Event</Text>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Event Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Medication, Fidgeting"
                value={customEventName}
                onChangeText={setCustomEventName}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Color</Text>
              <View style={styles.colorOptions}>
                {['#4CAF50', '#2196F3', '#F44336', '#FF9800', '#9C27B0', '#FFC107'].map((color) => (
                  <TouchableOpacity
                    key={color}
                    style={[
                      styles.colorOption,
                      { backgroundColor: color },
                      customEventColor === color && styles.selectedColor
                    ]}
                    onPress={() => setCustomEventColor(color)}
                  />
                ))}
              </View>
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]} 
                onPress={() => setShowCustomEventModal(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]} 
                onPress={handleAddCustomEvent}
              >
                <Text style={styles.modalButtonText}>Add Event</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  eventsSection: {
    marginBottom: 24,
  },
  eventsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  eventButton: {
    width: '48%',
    borderRadius: 8,
    padding: 16,
    marginVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedEvent: {
    borderWidth: 3,
    borderColor: '#333',
  },
  eventButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  customEventSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  customEventButton: {
    backgroundColor: '#607D8B',
    borderRadius: 8,
    padding: 16,
    width: '100%',
    alignItems: 'center',
  },
  customEventButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logDetailsSection: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  notesContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  notesInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 24,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
  },
  colorOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  selectedColor: {
    borderWidth: 3,
    borderColor: '#333',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  modalButton: {
    borderRadius: 4,
    padding: 12,
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  cancelButton: {
    backgroundColor: '#9E9E9E',
  },
  modalButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});