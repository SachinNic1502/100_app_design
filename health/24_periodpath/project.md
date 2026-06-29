# PeriodPath - Project Details

## UI Structure

### Main Navigation
- **Bottom Tab Navigation**
  - Calendar
  - Cycle
  - Insights
  - Health
  - Profile

### Screen Hierarchy
```
App
├── Auth Stack
│   ├── Login
│   └── Register
├── Main Tabs
│   ├── Calendar
│   │   ├── Monthly View
│   │   ├── Daily Symptoms
│   │   ├── Period Predictions
│   │   └── Event Logging
│   ├── Cycle
│   │   ├── Current Cycle
│   │   ├── Cycle History
│   │   ├── Symptom Patterns
│   │   └── Fertility Window
│   ├── Insights
│   │   ├── Health Analytics
│   │   ├── Predictions
│   │   ├── Trends
│   │   └── Reports
│   ├── Health
│   │   ├── Symptom Tracker
│   │   ├── Medication Log
│   │   ├── Health Metrics
│   │   └── Provider Notes
│   └── Profile
│       ├── Health Profile
│       ├── Privacy Settings
│       ├── Data Export
│       └── Preferences
```

## Color Combination

### Primary Palette
- **Primary**: #E91E63 (Pink)
- **Primary Light**: #F06292 (Light Pink)
- **Primary Dark**: #C2185B (Dark Pink)

### Secondary Palette
- **Secondary**: #9C27B0 (Purple)
- **Secondary Light**: #BA68C8 (Light Purple)
- **Secondary Dark**: #7B1FA2 (Dark Purple)

### Neutral Colors
- **Background**: #FCE4EC (Very Light Pink)
- **Surface**: #FFFFFF (White)
- **Text Primary**: #880E4F (Deep Pink)
- **Text Secondary**: #AD1457 (Medium Pink)
- **Border**: #F8BBD0 (Light Pink)

### Accent Colors
- **Success**: #4CAF50 (Green)
- **Warning**: #FF9800 (Orange)
- **Error**: #F44336 (Red)
- **Info**: #2196F3 (Blue)

## Layout Design

### Grid System
- **Base Unit**: 8dp
- **Columns**: 4-column grid for mobile
- **Spacing**: 8dp, 16dp, 24dp, 32dp

### Component Heights
- **Header**: 56dp
- **Tab Bar**: 64dp
- **Calendar Cell**: 48dp
- **Cycle Card**: 140dp
- **Button**: 48dp
- **Input Field**: 56dp

### Typography
- **Headlines**: 24sp, Medium
- **Titles**: 20sp, Medium
- **Body**: 16sp, Regular
- **Caption**: 14sp, Regular
- **Small**: 12sp, Regular

## Pages & Features

### 1. Calendar
**Features:**
- Interactive menstrual calendar
- Period predictions and reminders
- Fertility window visualization
- Symptom logging per day
- Event and appointment tracking
- Monthly cycle overview

### 2. Cycle Tracking
**Features:**
- Detailed cycle history
- Symptom pattern analysis
- Flow intensity tracking
- Ovulation predictions
- Cycle irregularity alerts
- Personalized cycle insights

### 3. Insights
**Features:**
- Health trend analysis
- Medical-grade predictions
- Symptom correlations
- Fertility insights
- Health reports
- Pattern recognition

### 4. Health Tracking
**Features:**
- Comprehensive symptom logger
- Medication and supplement tracking
- Mood and energy levels
- Physical symptoms
- Lifestyle factors
- Provider note integration

### 5. Profile
**Features:**
- Personal health profile
- Privacy and security settings
- Data export for medical use
- Notification preferences
- Backup and sync
- Emergency information

## Key Features

### Core Functionality
- **Cycle Prediction**: Advanced algorithms for accurate period and fertility predictions
- **Symptom Tracking**: Comprehensive symptom logging with pattern analysis
- **Health Insights**: Medical-grade analysis and recommendations
- **Privacy Protection**: End-to-end encryption for sensitive health data
- **Provider Integration**: Share data with healthcare providers

### Advanced Features
- **AI Health Analysis**: Machine learning for personalized health insights
- **Fertility Optimization**: Advanced conception planning tools
- **Health Correlations**: Cross-reference symptoms with lifestyle factors
- **Medical Reporting**: Generate reports for healthcare providers
- **Research Participation**: Contribute to women's health research

### Technical Features
- **Biometric Security**: Fingerprint and face recognition for data protection
- **Cloud Sync**: Secure, encrypted backup across devices
- **Offline Access**: Full functionality without internet connection
- **Data Export**: Export health data in standard medical formats
- **Research-Grade Accuracy**: Clinically validated prediction algorithms

## User Flow

1. **Onboarding**: Set up personal health profile and privacy preferences
2. **Daily Logging**: Track symptoms, flow, and related health data
3. **Pattern Recognition**: Review insights and predictions
4. **Health Management**: Use data for health planning and provider visits
5. **Continuous Learning**: Benefit from improving AI predictions

## MVP Features (Phase 1)
- Basic period tracking
- Simple calendar view
- Symptom logging
- Basic predictions
- Privacy protection

## Future Enhancements
- Advanced fertility tracking
- Integration with wearables
- Telehealth platform
- AI health coach
- Research partnerships
