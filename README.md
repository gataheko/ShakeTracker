# ShakeTracker — Final Project

A React Native (Expo) mobile app that reads the device accelerometer in real time and lets you save readings to persistent storage.

## Requirements Met

| Requirement | Implementation |
|---|---|
| Multi-screen navigation | Home + Log screens via Bottom Tab Navigator |
| Persistent data | AsyncStorage saves/loads readings across app restarts |
| Sensor integration | `expo-sensors` Accelerometer (X, Y, Z axes) |
| Accessibility | Large touch targets (min 52px), accessibilityLabel on every interactive element, high-contrast colors |

---

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Start Expo
```bash
npx expo start
```

### 3. Run on emulator or device
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with the **Expo Go** app on a physical device

---

## Project Structure

```
ShakeTracker/
├── App.js                        # Root navigation (Bottom Tabs)
├── app.json                      # Expo config
├── package.json
└── src/
    ├── screens/
    │   ├── HomeScreen.js         # Live accelerometer + Log button
    │   └── LogScreen.js          # Saved readings list + Clear
    └── storage/
        └── storage.js            # AsyncStorage helpers
```

---

## Features

### Home Screen
- Live X / Y / Z accelerometer values updating every 300ms
- "Log This Reading" button saves current values with a timestamp
- "Pause / Resume Sensor" toggle
- "View Log" shortcut to navigate to the Log screen

### Log Screen
- Displays all saved readings (newest first)
- Shows entry count
- "Clear All" button with confirmation dialog
- Empty state with navigation back to Home

---

## Accessibility Features
- All buttons have `accessibilityRole="button"` and `accessibilityLabel`
- Minimum touch target height of 52px on all interactive elements (44px minimum recommended)
- Color contrast: blue #3a86ff on white, checked against WCAG AA
- Readable font sizes (minimum 12px for labels, 14px+ for content)

---

## Figma Design
[Add your Figma link here]

The screen mockup shows:
- Screen 1: Home (accelerometer cards, Log button)
- Screen 2: Log (reading history, Clear All)
- Navigation flow: Tab bar (always visible) + in-screen navigation buttons
