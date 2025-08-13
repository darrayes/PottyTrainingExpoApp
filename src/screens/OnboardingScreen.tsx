import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { useSettings } from '@/src/hooks/useSettings';
import { useRouter } from 'expo-router';
import { generateDefaultTimers } from '@/src/utils/TimerUtils';
import { saveTimer } from '@/src/utils/StorageUtils';

export default function OnboardingScreen() {
  const router = useRouter();
  const { updateDailySchedule, updateSettings } = useSettings();
  
  const [step, setStep] = useState(1);
  const [wakeUpTime, setWakeUpTime] = useState('07:00');
  const [breakfastTime, setBreakfastTime] = useState('08:00');
  const [lunchTime, setLunchTime] = useState('12:00');
  const [dinnerTime, setDinnerTime] = useState('18:00');
  const [sleepTime, setSleepTime] = useState('21:00');
  const [numTimers, setNumTimers] = useState('3');
  const [timerInterval, setTimerInterval] = useState('30');
  const [alarmTone, setAlarmTone] = useState('Beep');

  const totalSteps = 3;

  const handleNext = async () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Finish onboarding
      try {
        // Save daily schedule
        await updateDailySchedule({
          wakeUpTime,
          breakfastTime,
          lunchTime,
          dinnerTime,
          sleepTime,
        });
        
        // Generate and save default timers
        const defaultTimers = generateDefaultTimers(
          wakeUpTime,
          breakfastTime,
          lunchTime,
          dinnerTime,
          sleepTime
        );
        
        // Save each timer
        for (const timer of defaultTimers) {
          await saveTimer({ ...timer, id: Date.now().toString() + Math.random() });
        }
        
        // Save settings
        await updateSettings({
          quietHoursEnabled: true,
          quietHoursStart: sleepTime,
          quietHoursEnd: wakeUpTime,
          driveSyncEnabled: false,
          encryptionEnabled: true,
        });
        
        // Navigate to home screen
        router.replace('/(tabs)');
      } catch (error) {
        console.error('Error completing onboarding:', error);
      }
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSkip = () => {
    router.replace('/(tabs)');
  };

  const renderStep1 = () => (
    <View>
      <Text style={styles.question}>What are the key times in your child's daily routine?</Text>
      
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
    </View>
  );

  const renderStep2 = () => (
    <View>
      <Text style={styles.question}>How many timers do you need and at what intervals?</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Number of Timers:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 3"
          value={numTimers}
          onChangeText={setNumTimers}
          keyboardType="numeric"
        />
      </View>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Timer Interval (minutes):</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 30"
          value={timerInterval}
          onChangeText={setTimerInterval}
          keyboardType="numeric"
        />
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View>
      <Text style={styles.question}>What alarm tone would you prefer for timers?</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Preferred Alarm Tone:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Beep, Chime, Ring"
          value={alarmTone}
          onChangeText={setAlarmTone}
        />
      </View>
      
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Based on your inputs, we'll automatically generate default timers and set quiet hours to coincide with sleep schedule.
        </Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to Potty Training Assistant</Text>
        <Text style={styles.subtitle}>Let's set up your child's routine</Text>
      </View>
      
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(step / totalSteps) * 100}%` }]} />
        </View>
        <Text style={styles.progressText}>Step {step} of {totalSteps}</Text>
      </View>
      
      <View style={styles.content}>
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </View>
      
      <View style={styles.buttonContainer}>
        {step > 1 && (
          <TouchableOpacity style={[styles.button, styles.prevButton]} onPress={handlePrevious}>
            <Text style={styles.buttonText}>Previous</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity style={[styles.button, styles.nextButton]} onPress={handleNext}>
          <Text style={styles.buttonText}>{step === totalSteps ? 'Finish' : 'Next'}</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipButtonText}>Skip and Configure Later</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginVertical: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  progressBar: {
    height: 10,
    width: '100%',
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
  progressText: {
    fontSize: 16,
    color: '#666',
  },
  content: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 24,
    marginVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  question: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
    color: '#333',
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
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    padding: 16,
    marginTop: 24,
  },
  infoText: {
    fontSize: 14,
    color: '#1976d2',
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 24,
  },
  button: {
    borderRadius: 8,
    padding: 16,
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  prevButton: {
    backgroundColor: '#9E9E9E',
  },
  nextButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  skipButton: {
    alignItems: 'center',
    marginVertical: 16,
  },
  skipButtonText: {
    color: '#2196F3',
    fontSize: 16,
  },
});