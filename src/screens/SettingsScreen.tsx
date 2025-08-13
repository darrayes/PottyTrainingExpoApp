import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Switch, ScrollView, Modal, TextInput } from 'react-native';
import { useSettings } from '@/src/hooks/useSettings';
import { Settings, DailySchedule } from '@/src/models';

export default function SettingsScreen() {
  const { settings, dailySchedule, updateSettings, updateDailySchedule } = useSettings();
  
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(settings?.quietHoursEnabled || false);
  const [quietHoursStart, setQuietHoursStart] = useState(settings?.quietHoursStart || '22:00');
  const [quietHoursEnd, setQuietHoursEnd] = useState(settings?.quietHoursEnd || '07:00');
  const [driveSyncEnabled, setDriveSyncEnabled] = useState(settings?.driveSyncEnabled || false);
  const [driveFolder, setDriveFolder] = useState(settings?.driveFolder || '');
  
  const [wakeUpTime, setWakeUpTime] = useState(dailySchedule?.wakeUpTime || '07:00');
  const [breakfastTime, setBreakfastTime] = useState(dailySchedule?.breakfastTime || '08:00');
  const [lunchTime, setLunchTime] = useState(dailySchedule?.lunchTime || '12:00');
  const [dinnerTime, setDinnerTime] = useState(dailySchedule?.dinnerTime || '18:00');
  const [sleepTime, setSleepTime] = useState(dailySchedule?.sleepTime || '21:00');
  
  const [modalVisible, setModalVisible] = useState(false);
  const [scheduleModalVisible, setScheduleModalVisible] = useState(false);

  const handleSaveQuietHours = async () => {
    if (settings) {
      try {
        await updateSettings({
          ...settings,
          quietHoursEnabled,
          quietHoursStart,
          quietHoursEnd,
        });
        setModalVisible(false);
      } catch (error) {
        console.error('Error saving quiet hours:', error);
      }
    }
  };

  const handleSaveSchedule = async () => {
    try {
      await updateDailySchedule({
        wakeUpTime,
        breakfastTime,
        lunchTime,
        dinnerTime,
        sleepTime,
      });
      setScheduleModalVisible(false);
    } catch (error) {
      console.error('Error saving schedule:', error);
    }
  };

  const handleToggleDriveSync = async (value: boolean) => {
    if (settings) {
      try {
        await updateSettings({
          ...settings,
          driveSyncEnabled: value,
        });
        setDriveSyncEnabled(value);
      } catch (error) {
        console.error('Error updating drive sync:', error);
      }
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      
      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Quiet Hours</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>Enable Quiet Hours</Text>
          <Switch
            value={quietHoursEnabled}
            onValueChange={setQuietHoursEnabled}
          />
        </View>
        
        {quietHoursEnabled && (
          <TouchableOpacity 
            style={styles.settingItem} 
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.settingLabel}>
              {quietHoursStart} - {quietHoursEnd}
            </Text>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Data & Sync</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>Google Drive Sync</Text>
          <Switch
            value={driveSyncEnabled}
            onValueChange={handleToggleDriveSync}
          />
        </View>
        
        {driveSyncEnabled && (
          <View style={styles.settingItem}>
            <TextInput
              style={styles.input}
              placeholder="Drive Folder Path"
              value={driveFolder}
              onChangeText={setDriveFolder}
            />
          </View>
        )}
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Personalization</Text>
        <TouchableOpacity 
          style={styles.settingItem}
          onPress={() => setScheduleModalVisible(true)}
        >
          <Text style={styles.settingLabel}>Edit Daily Schedule</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingLabel}>Preferred Alarm Tones</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Security</Text>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingLabel}>Data Encryption</Text>
          <Text style={styles.statusText}>Enabled</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>About</Text>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingLabel}>App Version</Text>
          <Text style={styles.statusText}>1.0.0</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingLabel}>Privacy Policy</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Set Quiet Hours</Text>
            
            <View style={styles.timeInputContainer}>
              <Text style={styles.timeLabel}>Start Time:</Text>
              <TextInput
                style={styles.timeInput}
                placeholder="HH:MM"
                value={quietHoursStart}
                onChangeText={setQuietHoursStart}
              />
            </View>
            
            <View style={styles.timeInputContainer}>
              <Text style={styles.timeLabel}>End Time:</Text>
              <TextInput
                style={styles.timeInput}
                placeholder="HH:MM"
                value={quietHoursEnd}
                onChangeText={setQuietHoursEnd}
              />
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]} 
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]} 
                onPress={handleSaveQuietHours}
              >
                <Text style={styles.modalButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={scheduleModalVisible}
        onRequestClose={() => setScheduleModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Daily Schedule</Text>
            
            <View style={styles.timeInputContainer}>
              <Text style={styles.timeLabel}>Wake-up Time:</Text>
              <TextInput
                style={styles.timeInput}
                placeholder="HH:MM"
                value={wakeUpTime}
                onChangeText={setWakeUpTime}
              />
            </View>
            
            <View style={styles.timeInputContainer}>
              <Text style={styles.timeLabel}>Breakfast Time:</Text>
              <TextInput
                style={styles.timeInput}
                placeholder="HH:MM"
                value={breakfastTime}
                onChangeText={setBreakfastTime}
              />
            </View>
            
            <View style={styles.timeInputContainer}>
              <Text style={styles.timeLabel}>Lunch Time:</Text>
              <TextInput
                style={styles.timeInput}
                placeholder="HH:MM"
                value={lunchTime}
                onChangeText={setLunchTime}
              />
            </View>
            
            <View style={styles.timeInputContainer}>
              <Text style={styles.timeLabel}>Dinner Time:</Text>
              <TextInput
                style={styles.timeInput}
                placeholder="HH:MM"
                value={dinnerTime}
                onChangeText={setDinnerTime}
              />
            </View>
            
            <View style={styles.timeInputContainer}>
              <Text style={styles.timeLabel}>Sleep Time:</Text>
              <TextInput
                style={styles.timeInput}
                placeholder="HH:MM"
                value={sleepTime}
                onChangeText={setSleepTime}
              />
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]} 
                onPress={() => setScheduleModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]} 
                onPress={handleSaveSchedule}
              >
                <Text style={styles.modalButtonText}>Save</Text>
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
  settingsSection: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
  },
  editText: {
    color: '#2196F3',
    fontSize: 16,
  },
  arrow: {
    color: '#999',
    fontSize: 20,
  },
  statusText: {
    color: '#666',
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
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
  timeInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  timeLabel: {
    flex: 1,
    fontSize: 16,
  },
  timeInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 12,
    width: 100,
    textAlign: 'center',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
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