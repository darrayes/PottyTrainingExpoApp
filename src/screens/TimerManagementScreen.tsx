import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, FlatList, Modal, TextInput } from 'react-native';
import { useTimers } from '@/src/hooks/useTimers';
import { Timer } from '@/src/models';

export default function TimerManagementScreen() {
  const { timers, addTimer, updateTimer, removeTimer } = useTimers();
  
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTimer, setEditingTimer] = useState<Timer | null>(null);
  const [timerName, setTimerName] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [alarmTone, setAlarmTone] = useState('');

  const handleAddTimer = () => {
    setEditingTimer(null);
    setTimerName('');
    setStartTime('');
    setEndTime('');
    setAlarmTone('');
    setModalVisible(true);
  };

  const handleEditTimer = (timer: Timer) => {
    setEditingTimer(timer);
    setTimerName(timer.name);
    setStartTime(timer.startTime);
    setEndTime(timer.endTime);
    setAlarmTone(timer.alarmTone);
    setModalVisible(true);
  };

  const handleSaveTimer = async () => {
    try {
      if (editingTimer) {
        // Edit existing timer
        await updateTimer({
          ...editingTimer,
          name: timerName,
          startTime,
          endTime,
          alarmTone,
        });
      } else {
        // Add new timer
        await addTimer({
          name: timerName,
          startTime,
          endTime,
          alarmTone,
          reminderEnabled: true,
        });
      }
      setModalVisible(false);
    } catch (error) {
      console.error('Error saving timer:', error);
    }
  };

  const handleDeleteTimer = async (id: string) => {
    try {
      await removeTimer(id);
    } catch (error) {
      console.error('Error deleting timer:', error);
    }
  };

  const renderTimerItem = ({ item }: { item: Timer }) => (
    <View style={styles.timerItem}>
      <View style={styles.timerInfo}>
        <Text style={styles.timerName}>{item.name}</Text>
        <Text style={styles.timerTime}>{item.startTime} - {item.endTime}</Text>
        <Text style={styles.alarmTone}>Alarm: {item.alarmTone}</Text>
      </View>
      <View style={styles.timerActions}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.editButton]} 
          onPress={() => handleEditTimer(item)}
        >
          <Text style={styles.actionButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.actionButton, styles.deleteButton]} 
          onPress={() => handleDeleteTimer(item.id)}
        >
          <Text style={styles.actionButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Focus Timers</Text>
      
      <FlatList
        data={timers}
        renderItem={renderTimerItem}
        keyExtractor={(item) => item.id.toString()}
        style={styles.timerList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No timers set up yet</Text>
          </View>
        }
      />
      
      <TouchableOpacity style={styles.addButton} onPress={handleAddTimer}>
        <Text style={styles.addButtonText}>+ Add Timer</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{editingTimer ? 'Edit Timer' : 'Add Timer'}</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Timer Name"
              value={timerName}
              onChangeText={setTimerName}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Start Time (HH:MM)"
              value={startTime}
              onChangeText={setStartTime}
            />
            
            <TextInput
              style={styles.input}
              placeholder="End Time (HH:MM)"
              value={endTime}
              onChangeText={setEndTime}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Alarm Tone"
              value={alarmTone}
              onChangeText={setAlarmTone}
            />
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]} 
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]} 
                onPress={handleSaveTimer}
              >
                <Text style={styles.modalButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
  timerList: {
    flex: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
  timerItem: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timerInfo: {
    flex: 1,
  },
  timerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  timerTime: {
    fontSize: 16,
    color: '#666',
    marginVertical: 4,
  },
  alarmTone: {
    fontSize: 14,
    color: '#999',
  },
  timerActions: {
    flexDirection: 'row',
  },
  actionButton: {
    borderRadius: 4,
    padding: 8,
    marginHorizontal: 4,
  },
  editButton: {
    backgroundColor: '#2196F3',
  },
  deleteButton: {
    backgroundColor: '#F44336',
  },
  actionButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginVertical: 16,
  },
  addButtonText: {
    color: 'white',
    fontSize: 18,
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 12,
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  saveButton: {
    backgroundColor: '#4CAF50',
  },
  modalButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});