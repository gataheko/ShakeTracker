import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { loadReadings, clearReadings } from '../storage/storage';

export default function LogScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [readings, setReadings] = useState([]);

  // Reload data every time this tab comes into focus
  useFocusEffect(
    useCallback(() => {
      async function fetch() {
        const data = await loadReadings();
        setReadings(data);
      }
      fetch();
    }, [])
  );

  function handleClear() {
    Alert.alert(
      'Clear all readings?',
      'This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearReadings();
            setReadings([]);
          },
        },
      ]
    );
  }

  function renderItem({ item, index }) {
    return (
      <View
        style={styles.row}
        accessible={true}
        accessibilityLabel={`Entry ${index + 1}: X ${item.x}, Y ${item.y}, Z ${item.z}, logged at ${item.timestamp}`}
      >
        <View style={styles.rowLeft}>
          <Text style={styles.rowIndex}>#{readings.length - index}</Text>
          <Text style={styles.rowValues}>
            X {item.x}  ·  Y {item.y}  ·  Z {item.z}
          </Text>
        </View>
        <Text style={styles.rowTime}>{item.timestamp}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Reading Log</Text>
        <Text style={styles.subtitle}>Saved accelerometer entries</Text>
      </View>

      {/* Stats bar */}
      <View style={styles.statsBar}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{readings.length}</Text>
          <Text style={styles.statLabel}>Total entries</Text>
        </View>
        <TouchableOpacity
          style={styles.clearBtn}
          onPress={handleClear}
          disabled={readings.length === 0}
          accessibilityRole="button"
          accessibilityLabel="Clear all readings"
          accessibilityHint="Permanently deletes all saved entries"
        >
          <Text style={[styles.clearBtnText, readings.length === 0 && styles.clearBtnDisabled]}>
            🗑  Clear all
          </Text>
        </TouchableOpacity>
      </View>

      {/* List or empty state */}
      {readings.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyTitle}>No readings yet</Text>
          <Text style={styles.emptyBody}>
            Go to the Home tab and tap "Log This Reading" to save your first entry.
          </Text>
          <TouchableOpacity
            style={styles.goHomeBtn}
            onPress={() => navigation.navigate('Home')}
            accessibilityRole="button"
            accessibilityLabel="Go to home screen"
          >
            <Text style={styles.goHomeBtnText}>Go to Home →</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={readings}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          accessibilityLabel="List of saved accelerometer readings"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4ff',
  },
  header: {
    backgroundColor: '#3a86ff',
    padding: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  stat: {},
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e1b4b',
  },
  statLabel: {
    fontSize: 11,
    color: '#6b7280',
  },
  clearBtn: {
    backgroundColor: '#fef2f2',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
    minHeight: 44, // accessibility
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  clearBtnText: {
    color: '#dc2626',
    fontSize: 13,
    fontWeight: '600',
  },
  clearBtnDisabled: {
    color: '#d1d5db',
  },
  list: {
    padding: 16,
  },
  row: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 56, // accessibility
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  rowLeft: { flex: 1 },
  rowIndex: {
    fontSize: 11,
    color: '#3a86ff',
    fontWeight: '600',
    marginBottom: 2,
  },
  rowValues: {
    fontSize: 13,
    color: '#374151',
    fontVariant: ['tabular-nums'],
  },
  rowTime: {
    fontSize: 12,
    color: '#9ca3af',
    marginLeft: 8,
  },
  separator: { height: 8 },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e1b4b',
    marginBottom: 8,
  },
  emptyBody: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  goHomeBtn: {
    backgroundColor: '#3a86ff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 28,
    minHeight: 52,
    justifyContent: 'center',
  },
  goHomeBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});
