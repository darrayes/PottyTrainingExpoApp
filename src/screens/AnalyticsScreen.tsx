import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';

export default function AnalyticsScreen() {
  // Mock data for analytics
  const performanceData = {
    successes: 12,
    accidents: 3,
    successRate: 80,
  };

  const drinkToPeeData = [
    { day: 'Mon', drinks: 5, pees: 4 },
    { day: 'Tue', drinks: 6, pees: 5 },
    { day: 'Wed', drinks: 4, pees: 3 },
    { day: 'Thu', drinks: 7, pees: 6 },
    { day: 'Fri', drinks: 5, pees: 4 },
    { day: 'Sat', drinks: 6, pees: 5 },
    { day: 'Sun', drinks: 4, pees: 3 },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Analytics & Reports</Text>
      
      <View style={styles.reportSection}>
        <Text style={styles.sectionTitle}>Performance Summary</Text>
        <View style={styles.performanceCard}>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceLabel}>Successes</Text>
            <Text style={styles.performanceValue}>{performanceData.successes}</Text>
          </View>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceLabel}>Accidents</Text>
            <Text style={styles.performanceValue}>{performanceData.accidents}</Text>
          </View>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceLabel}>Success Rate</Text>
            <Text style={[styles.performanceValue, styles.successRate]}>{performanceData.successRate}%</Text>
          </View>
        </View>
      </View>

      <View style={styles.reportSection}>
        <Text style={styles.sectionTitle}>Drink-to-Pee Correlation</Text>
        <View style={styles.chartContainer}>
          <Text style={styles.chartPlaceholder}>Chart visualization would appear here</Text>
        </View>
        <View style={styles.chartLegend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#2196F3' }]} />
            <Text>Drinks</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#4CAF50' }]} />
            <Text>Pees</Text>
          </View>
        </View>
      </View>

      <View style={styles.reportSection}>
        <Text style={styles.sectionTitle}>24-Hour Event Heatmap</Text>
        <View style={styles.heatmapContainer}>
          <Text style={styles.chartPlaceholder}>Heatmap visualization would appear here</Text>
        </View>
      </View>

      <View style={styles.actionsSection}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Generate Custom Report</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.exportButton]}>
          <Text style={styles.actionButtonText}>Export Data (CSV/PDF)</Text>
        </TouchableOpacity>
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
  reportSection: {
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
  performanceCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  performanceItem: {
    alignItems: 'center',
  },
  performanceLabel: {
    fontSize: 14,
    color: '#666',
  },
  performanceValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  successRate: {
    color: '#4CAF50',
  },
  chartContainer: {
    height: 200,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  chartPlaceholder: {
    color: '#999',
    fontStyle: 'italic',
  },
  chartLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  heatmapContainer: {
    height: 250,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  actionsSection: {
    marginVertical: 24,
  },
  actionButton: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginVertical: 8,
  },
  exportButton: {
    backgroundColor: '#9C27B0',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});