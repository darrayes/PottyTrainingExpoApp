import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useEventLogs } from '@/src/hooks/useEventLogs';
import { useTimers } from '@/src/hooks/useTimers';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const { eventLogs } = useEventLogs();
  const { timers } = useTimers();

  // Default events as per FSD
  const defaultEvents = [
    { id: 1, name: 'Pee Success', icon: 'check', color: '#4CAF50' },
    { id: 2, name: 'Poop Success', icon: 'check', color: '#2196F3' },
    { id: 3, name: 'Pee Accident', icon: 'times', color: '#F44336' },
    { id: 4, name: 'Poop Accident', icon: 'times', color: '#FF9800' },
    { id: 5, name: 'Drank Fluids', icon: 'glass', color: '#9C27B0' },
    { id: 6, name: 'Ate Meal', icon: 'cutlery', color: '#FFC107' },
  ];

  // Get the next active timer
  const nextTimer = timers.length > 0 ? timers[0] : null;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Potty Training Assistant</Text>
      
      <View style={styles.timerSection}>
        <Text style={styles.sectionTitle}>Next Focus Timer</Text>
        {nextTimer ? (
          <View style={styles.timerCard}>
            <Text style={styles.timerName}>{nextTimer.name}</Text>
            <Text style={styles.timerTime}>{nextTimer.startTime} - {nextTimer.endTime}</Text>
            <Text style={styles.timerStatus}>Active</Text>
          </View>
        ) : (
          <View style={styles.noTimerCard}>
            <Text style={styles.noTimerText}>No timers set up yet</Text>
            <Link href="/(tabs)/two" asChild>
              <TouchableOpacity style={styles.setupButton}>
                <Text style={styles.setupButtonText}>Set up Timers</Text>
              </TouchableOpacity>
            </Link>
          </View>
        )}
      </View>

      <View style={styles.eventsSection}>
        <Text style={styles.sectionTitle}>Log Event</Text>
        <View style={styles.eventsGrid}>
          {defaultEvents.map((event) => (
            <TouchableOpacity
              key={event.id}
              style={[styles.eventButton, { backgroundColor: event.color }]}
              onPress={() => console.log('Logging event:', event.id)}
            >
              <Text style={styles.eventButtonText}>{event.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.customEventSection}>
        <Link href="/log-event" asChild>
          <TouchableOpacity style={styles.customEventButton}>
            <Text style={styles.customEventButtonText}>+ Log Custom Event</Text>
          </TouchableOpacity>
        </Link>
      </View>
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
  timerSection: {
    marginBottom: 24,
  },
  timerCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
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
  timerStatus: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  noTimerCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  noTimerText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  setupButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 12,
  },
  setupButtonText: {
    color: 'white',
    fontWeight: 'bold',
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
  eventButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  customEventSection: {
    alignItems: 'center',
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
});