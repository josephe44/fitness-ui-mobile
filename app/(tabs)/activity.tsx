import CircularProgress from '@/components/CircularProgress';
import React, { useState } from 'react';
import { Dimensions, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Ionicons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;

export default function ActivityScreen() {
  const [activeTab, setActiveTab] = useState('Week');
  const tabs = ['Daily', 'Week', 'Month'];

  // Dummy data for react-native-chart-kit
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [20, 30, 25, 45, 80, 50, 40],
        color: (opacity = 1) => `rgba(255, 215, 0, ${opacity})`, // yellow line
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundGradientFrom: '#181818',
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: '#181818',
    backgroundGradientToOpacity: 0,
    color: (opacity = 1) => `rgba(212, 255, 0, ${opacity})`,
    strokeWidth: 3,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
    propsForDots: {
      r: '6',
      strokeWidth: '3',
      stroke: '#FFF',
      fill: '#D4FF00',
    },
    decimalPlaces: 0,
    propsForBackgroundLines: {
      strokeDasharray: '4',
      stroke: 'rgba(255,255,255,0.08)',
    },
    propsForLabels: {
      fontSize: 12,
      fontFamily: 'System',
    },
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My activity</Text>
        </View>

        {/* Main Ring & Legend Card */}
        <View style={styles.activityCard}>
          <View style={styles.ringContainer}>
            <CircularProgress
              size={240}
              strokeWidth={32}
              progress={50}
              color="#D4FF00"
              backgroundColor="#333"
              label="Completed"
            />
          </View>

          {/* Legend */}
          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View style={styles.legendRow}>
                <View style={[styles.legendDot, { backgroundColor: '#ff443a' }]} />
                <Text style={styles.legendValue}>1200 kacl</Text>
              </View>
              <Text style={styles.legendLabel}>Target</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={styles.legendRow}>
                <View style={[styles.legendDot, { backgroundColor: '#f2a900' }]} />
                <Text style={styles.legendValue}>600 kacl</Text>
              </View>
              <Text style={styles.legendLabel}>Burned</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={styles.legendRow}>
                <View style={[styles.legendDot, { backgroundColor: '#32ade6' }]} />
                <Text style={styles.legendValue}>600 kacl</Text>
              </View>
              <Text style={styles.legendLabel}>Remaining</Text>
            </View>
          </View>
        </View>

        {/* Stat Cards */}
        <View style={styles.statsGrid}>
          {/* Card 1 */}
          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Text style={styles.statValue}>
                489<Text style={styles.statUnit}>kacl</Text>
              </Text>
              <Text style={styles.statPercentageOrange}>15%</Text>
            </View>
            <Text style={styles.statLabel}>CaroriesBurned</Text>
            
            <View style={styles.statFooterRow}>
              <Ionicons name="walk" size={24} color="#333" />
              <View style={styles.miniChartPlaceholder}>
                <View style={[styles.miniBar, { height: 10, backgroundColor: '#444' }]} />
                <View style={[styles.miniBar, { height: 16, backgroundColor: '#444' }]} />
                <View style={[styles.miniBar, { height: 26, backgroundColor: '#444' }]} />
                <View style={[styles.miniBar, { height: 18, backgroundColor: '#FF4500' }]} />
                <View style={[styles.miniBar, { height: 12, backgroundColor: '#444' }]} />
              </View>
            </View>
          </View>

          {/* Card 2 */}
          <View style={styles.statCard}>
            <Text style={styles.statGoalTitle}>My Goals</Text>
            <Text style={styles.statGoalSubtitle}>Achieve your goals.</Text>
            
            <View style={styles.goalPillContainer}>
              <View style={styles.goalPill}>
                <View style={styles.goalPillOrangeArc} />
                <Text style={styles.goalPillText}>30%</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Workout Chart Section */}
        <View style={styles.workoutCard}>
          <View style={styles.workoutHeader}>
            <Text style={styles.workoutTitle}>Workout</Text>
            <View style={styles.workoutTabs}>
              {tabs.map((tab) => (
                <Text
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={[
                    styles.workoutTab,
                    activeTab === tab && styles.workoutTabActive,
                  ]}
                >
                  {tab}
                </Text>
              ))}
            </View>
          </View>

          <View style={styles.chartWrapper}>
            <View style={styles.chartHighlightBlock} />
            <LineChart
              data={data}
              width={screenWidth - 20} // width slightly larger than card to fit properly inside wrapper
              height={180}
              chartConfig={chartConfig}
              bezier
              style={{
                marginLeft: -10, // pull left to center
              }}
              withVerticalLines={false}
              withHorizontalLines={true}
              withVerticalLabels={true}
              withHorizontalLabels={false}
              transparent={true}
              hidePointsAtIndex={[0, 1, 2, 3, 5, 6]}
            />
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '600',
  },
  activityCard: {
    backgroundColor: '#181818',
    borderRadius: 36,
    paddingVertical: 40,
    paddingHorizontal: 20,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#252525',
    alignItems: 'center',
  },
  ringContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
  },
  legendItem: {
    alignItems: 'flex-start',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  legendValue: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  legendLabel: {
    color: '#888',
    fontSize: 13,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#1E1E1E',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  statValue: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  statUnit: {
    color: '#999',
    fontSize: 12,
    fontWeight: 'normal',
  },
  statPercentageOrange: {
    color: '#FF9800',
    fontSize: 12,
    fontWeight: '600',
  },
  statLabel: {
    color: '#888',
    fontSize: 12,
    marginBottom: 16,
  },
  statFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 'auto',
  },
  miniChartPlaceholder: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 30,
    gap: 4,
  },
  miniBar: {
    width: 6,
    borderRadius: 3,
  },
  statGoalTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  statGoalSubtitle: {
    color: '#888',
    fontSize: 13,
    marginBottom: 20,
  },
  goalPillContainer: {
    alignItems: 'flex-end',
    flex: 1,
    justifyContent: 'flex-end',
  },
  goalPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#444',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  goalPillOrangeArc: {
    position: 'absolute',
    left: 0,
    bottom: -5,
    width: 25,
    height: 10,
    borderWidth: 2,
    borderColor: '#FF9B42',
    borderBottomLeftRadius: 20,
  },
  goalPillText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  workoutCard: {
    backgroundColor: '#181818',
    borderRadius: 36,
    padding: 24,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#252525',
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  workoutTitle: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '600',
  },
  workoutTabs: {
    flexDirection: 'row',
  },
  workoutTab: {
    color: '#888',
    fontSize: 13,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginHorizontal: 2,
    backgroundColor: '#252525',
    overflow: 'hidden',
  },
  workoutTabActive: {
    color: '#FFF',
    backgroundColor: '#FF9B42',
  },
  chartWrapper: {
    position: 'relative',
    alignItems: 'center',
  },
  chartHighlightBlock: {
    position: 'absolute',
    bottom: 25,
    right: '31%', // roughly index 4
    width: 32,
    height: 110,
    backgroundColor: 'rgba(212,255,0,0.15)',
    zIndex: -1,
    borderRadius: 4,
  },
});
