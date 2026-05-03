import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'shaketracker_log';

/**
 * Load all saved readings from AsyncStorage.
 * Returns an array of reading objects, or [] on failure.
 */
export async function loadReadings() {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.error('loadReadings error:', e);
    return [];
  }
}

/**
 * Append a new reading to the stored list.
 * @param {{ x: number, y: number, z: number }} reading
 */
export async function saveReading(reading) {
  try {
    const existing = await loadReadings();
    const entry = {
      id: Date.now().toString(),
      x: reading.x.toFixed(2),
      y: reading.y.toFixed(2),
      z: reading.z.toFixed(2),
      timestamp: new Date().toLocaleTimeString(),
    };
    const updated = [entry, ...existing]; // newest first
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return entry;
  } catch (e) {
    console.error('saveReading error:', e);
  }
}

/**
 * Delete all stored readings.
 */
export async function clearReadings() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('clearReadings error:', e);
  }
}
