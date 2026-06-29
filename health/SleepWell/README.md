# 🌙 SleepWell - Sleep Tracking & Analysis App

A comprehensive sleep tracking and analysis application built with React Native and Expo, designed to help users improve their sleep quality through data-driven insights and personalized recommendations.

## 🚀 Features

### 📊 Sleep Tracking
- **Automatic Sleep Detection**: Start/stop sleep tracking with one tap
- **Sleep Stage Analysis**: Deep sleep, light sleep, REM, and awake time tracking
- **Sleep Quality Scoring**: Algorithm-based quality assessment
- **Factor Tracking**: Monitor caffeine, exercise, stress, and other sleep factors

### 📈 Analytics & Insights
- **Weekly Patterns**: Visualize your sleep patterns throughout the week
- **Monthly Trends**: Track long-term improvements and identify patterns
- **Sleep Quality Trends**: Monitor changes in sleep quality over time
- **Personalized Recommendations**: Get tips based on your sleep data

### 🎵 Sleep Sounds
- **Nature Sounds**: Rain, ocean waves, forest ambience
- **Ambient Sounds**: White noise and calming frequencies
- **Music Collection**: Piano melodies and meditation music
- **Volume Control**: Adjustable sound levels for optimal comfort

### ⏰ Smart Alarm
- **Smart Wake Window**: Wake during light sleep for better mornings
- **Customizable Settings**: Set alarm time and wake window duration
- **Gentle Wake**: Gradual volume increase for peaceful awakening

### 💡 Sleep Tips
- **Evidence-Based Advice**: Scientifically backed sleep improvement tips
- **Personalized Recommendations**: Tips tailored to your sleep patterns
- **Category Filtering**: Browse tips by difficulty and category
- **Implementation Tracking**: Track your progress with sleep improvements

## 🛠 Technology Stack

- **Framework**: Expo SDK 54
- **Navigation**: React Navigation (Bottom Tabs + Native Stack)
- **State Management**: Zustand with AsyncStorage persistence
- **Charts**: React Native Chart Kit
- **Animations**: React Native Animated API
- **Styling**: StyleSheet with design tokens
- **Storage**: AsyncStorage for data persistence

## 📱 App Architecture

```
src/
├── components/          # Reusable UI components
│   └── TextIcon.js     # Emoji-based icon component
├── constants/           # Design tokens and configuration
│   ├── theme.js        # Colors, typography, spacing
│   └── icons.js        # Sleep-themed icon mappings
├── navigation/          # App navigation structure
│   └── AppNavigator.js # Tab and stack navigation
├── screens/            # Main application screens
│   ├── HomeScreen.js       # Sleep overview and quick actions
│   ├── TrackerScreen.js    # Sleep tracking and goals
│   ├── AnalysisScreen.js   # Charts and analytics
│   ├── SoundsScreen.js     # Sleep sounds library
│   ├── TipsScreen.js       # Sleep tips and recommendations
│   └── ProfileScreen.js    # User profile and settings
└── store/              # Global state management
    └── sleepStore.js   # Zustand store with persistence
```

## 🎨 Design System

### Color Palette
- **Primary**: Indigo (#4F46E5) - Sleep-focused primary color
- **Secondary**: Purple (#7C3AED) - Accent and highlights
- **Sleep Stages**: Specialized colors for deep, light, REM, and awake states
- **Background**: Clean slate and card backgrounds for readability

### Typography
- **Headers**: Bold, large text for navigation and titles
- **Body**: Regular weight for readable content
- **Data**: Monospace for sleep metrics and time displays

### Animations
- **Entrance Animations**: Fade-in and slide-up effects for smooth loading
- **Micro-interactions**: Button presses and state changes
- **Chart Animations**: Smooth data visualization transitions

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd health/SleepWell
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

## 📊 Data & Privacy

- **Local Storage**: All sleep data stored locally using AsyncStorage
- **No Cloud Sync**: Data remains on device for privacy
- **Optional Sharing**: Users can choose to share analytics for research
- **GDPR Compliant**: Full data control and deletion options

## 🎯 Key Features in Detail

### Sleep Quality Algorithm
The app calculates sleep quality based on:
- **Duration**: 7-9 hours optimal range
- **Consistency**: Regular sleep schedule
- **Sleep Stages**: Balanced deep/light/REM ratios
- **Factors**: Caffeine, exercise, stress, screen time, temperature

### Smart Wake Technology
- **Sleep Stage Detection**: Monitors for light sleep phases
- **30-Minute Window**: Configurable wake window for optimal timing
- **Gradual Alarm**: Volume increases over 5 minutes
- **Backup Alarm**: Ensures you wake up even if deep sleep persists

### Sleep Sounds Library
- **Loop Technology**: Seamless audio looping for all-night playback
- **Volume Fading**: Gradual volume reduction for natural sleep onset
- **Timer Options**: Auto-stop after 15, 30, 45, or 60 minutes
- **Background Play**: Works with device locked and screen off

## 🚀 Future Enhancements

- **Health Integration**: Apple Health and Google Fit sync
- **Wearable Support**: Apple Watch, Fitbit, Garmin integration
- **AI Insights**: Machine learning for personalized recommendations
- **Social Features**: Sleep challenges and community support
- **Premium Sounds**: High-fidelity audio and exclusive content

## 📄 License

This project is part of the Health & Wellness Suite and follows the same licensing terms as the parent project.

## 🤝 Contributing

Contributions are welcome! Please read the contributing guidelines and submit pull requests for any improvements.

---

**Built with ❤️ for better sleep and healthier lives**
