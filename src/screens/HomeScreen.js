import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  AccessibilityInfo,
} from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { saveReading } from '../storage/storage';

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [data, setData] = useState({ x: 0, y: 0, z: 0 });
  const [isListening, setIsListening] = useState(false);
  const subscriptionRef = useRef(null);

  // Start the accelerometer when the screen mounts
  useEffect(() => {
    startSensor();
    return () => stopSensor(); // Clean up on unmount
  }, []);

  function startSensor() {
    Accelerometer.setUpdateInterval(300); // update every 300ms
    subscriptionRef.current = Accelerometer.addListener(setData);
    setIsListening(true);
  }

  function stopSensor() {
    if (subscriptionRef.current) {
      subscriptionRef.current.remove();
      subscriptionRef.current = null;
    }
    setIsListening(false);
  }

  function toggleSensor() {
    isListening ? stopSensor() : startSensor();
  }

  async function handleLog() {
    await saveReading(data);
    Alert.alert('Saved!', 'Reading logged successfully.', [
      { text: 'OK' },
      { text: 'View Log', onPress: () => navigation.navigate('Log') },
    ]);
  }

  const format = (val) => (val >= 0 ? '+' : '') + Number(val).toFixed(3);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>ShakeTracker</Text>
        <Text style={styles.appSubtitle}>Live Accelerometer Readings</Text>
      </View>

      {/* Status badge */}
      <View
        style={[styles.badge, isListening ? styles.badgeActive : styles.badgeOff]}
        accessible={true}
        accessibilityLabel={isListening ? 'Sensor is active' : 'Sensor is paused'}
      >
        <Text style={[styles.badgeText, isListening ? styles.badgeTextActive : styles.badgeTextOff]}>
          {isListening ? '● Sensor Active' : '○ Sensor Paused'}
        </Text>
      </View>

      {/* Axis cards */}
      {[
        { axis: 'X', value: data.x, desc: 'Left / Right tilt' },
        { axis: 'Y', value: data.y, desc: 'Forward / Backward tilt' },
        { axis: 'Z', value: data.z, desc: 'Up / Down (gravity ≈ 9.8)' },
      ].map(({ axis, value, desc }) => (
        <View
          key={axis}
          style={styles.card}
          accessible={true}
          accessibilityLabel={`${axis} axis: ${format(value)} meters per second squared. ${desc}`}
        >
          <View style={styles.cardLeft}>
            <Text style={styles.axisLabel}>{axis} — axis</Text>
            <Text style={styles.axisDesc}>{desc}</Text>
          </View>
          <Text style={styles.axisValue}>{format(value)}</Text>
        </View>
      ))}

      <Text style={styles.unit}>m/s²</Text>

      {/* Action buttons */}
      <TouchableOpacity
        style={styles.primaryBtn}
        onPress={handleLog}
        accessibilityRole="button"
        accessibilityLabel="Log this accelerometer reading"
        accessibilityHint="Saves the current X Y Z values to your log"
      >
        <Text style={styles.primaryBtnText}>📥  Log This Reading</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryBtn}
        onPress={toggleSensor}
        accessibilityRole="button"
        accessibilityLabel={isListening ? 'Pause sensor' : 'Resume sensor'}
      >
        <Text style={styles.secondaryBtnText}>
          {isListening ? '⏸  Pause Sensor' : '▶  Resume Sensor'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.ghostBtn}
        onPress={() => navigation.navigate('Log')}
        accessibilityRole="button"
        accessibilityLabel="Go to reading log"
      >
        <Text style={styles.ghostBtnText}>View Log →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4ff',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: '#3a86ff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  appTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#ffffff',
  },
  appSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginBottom: 20,
    borderWidth: 1,
  },
  badgeActive: {
    backgroundColor: '#dcfce7',
    borderColor: '#16a34a',
  },
  badgeOff: {
    backgroundColor: '#f3f4f6',
    borderColor: '#d1d5db',
  },
  badgeText: { fontSize: 13, fontWeight: '500' },
  badgeTextActive: { color: '#15803d' },
  badgeTextOff: { color: '#6b7280' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    minHeight: 60, // accessibility: generous touch area
  },
  cardLeft: { flex: 1 },
  axisLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e1b4b',
  },
  axisDesc: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  axisValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#3a86ff',
    fontVariant: ['tabular-nums'],
  },
  unit: {
    textAlign: 'center',
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 24,
    marginTop: -4,
  },
  primaryBtn: {
    backgroundColor: '#3a86ff',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
    minHeight: 52, // accessibility
  },
  primaryBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#3a86ff',
    marginBottom: 12,
    minHeight: 52,
  },
  secondaryBtnText: {
    color: '#3a86ff',
    fontSize: 15,
    fontWeight: '600',
  },
  ghostBtn: {
    paddingVertical: 12,
    alignItems: 'center',
    minHeight: 44,
  },
  ghostBtnText: {
    color: '#6b7280',
    fontSize: 14,
  },
});
