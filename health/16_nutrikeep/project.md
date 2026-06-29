# NutriKeep - Project Details

## UI Structure

### Main Navigation
- **Bottom Tab Navigation**
  - Home Dashboard
  - Meal Planner
  - Barcode Scanner
  - Progress
  - Profile

### Screen Hierarchy
```
App
├── Auth Stack
│   ├── Login
│   └── Register
├── Main Tabs
│   ├── Home
│   │   ├── Today's Summary
│   │   ├── Quick Actions
│   │   └── Recent Meals
│   ├── Meal Planner
│   │   ├── Weekly View
│   │   ├── Meal Details
│   │   └── Recipe View
│   ├── Scanner
│   │   ├── Camera View
│   │   ├── Search Results
│   │   └── Manual Entry
│   ├── Progress
│   │   ├── Charts & Analytics
│   │   ├── Goals
│   │   └── History
│   └── Profile
│       ├── Settings
│       ├── Personal Info
│       └── Preferences
```

## Color Combination

### Primary Palette
- **Primary**: #2E7D32 (Deep Green)
- **Primary Light**: #4CAF50 (Light Green)
- **Primary Dark**: #1B5E20 (Dark Green)

### Secondary Palette
- **Secondary**: #FF6B35 (Vibrant Orange)
- **Secondary Light**: #FF8A65 (Light Orange)
- **Secondary Dark**: #E64A19 (Dark Orange)

### Neutral Colors
- **Background**: #FAFAFA (Light Gray)
- **Surface**: #FFFFFF (White)
- **Text Primary**: #212121 (Dark Gray)
- **Text Secondary**: #757575 (Medium Gray)
- **Border**: #E0E0E0 (Light Gray)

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
- **Card**: Minimum 120dp
- **Button**: 48dp
- **Input Field**: 56dp

### Typography
- **Headlines**: 24sp, Medium
- **Titles**: 20sp, Medium
- **Body**: 16sp, Regular
- **Caption**: 14sp, Regular
- **Small**: 12sp, Regular

## Pages & Features

### 1. Home Dashboard
**Features:**
- Today's calorie summary (consumed/remaining)
- Macro-nutrient breakdown chart
- Quick add meal button
- Recent meals list
- Water intake tracker
- Daily tips widget

### 2. Meal Planner
**Features:**
- Weekly calendar view
- Meal slots (Breakfast, Lunch, Dinner, Snacks)
- Recipe suggestions
- Meal prep reminders
- Grocery list generation
- Nutrition preview per meal

### 3. Barcode Scanner
**Features:**
- Camera-based barcode scanning
- Manual barcode entry
- Food database search
- Custom food creation
- Serving size adjustment
- Nutrition facts display

### 4. Progress Tracking
**Features:**
- Weight tracking chart
- Body measurements
- Before/after photos
- Goal progress visualization
- Calorie trends
- Macro distribution charts
- Achievement badges

### 5. Profile & Settings
**Features:**
- Personal information (age, height, weight, activity level)
- Dietary preferences (vegetarian, vegan, allergies)
- Calorie goals and macro targets
- Notification settings
- Data export/import
- App preferences

## Key Features

### Core Functionality
- **Barcode Scanning**: Advanced camera integration with food database
- **Meal Planning**: Drag-and-drop meal scheduling
- **Nutrition Tracking**: Real-time calorie and macro calculation
- **Progress Analytics**: Comprehensive charts and insights
- **Personalization**: AI-powered meal recommendations

### Advanced Features
- **Recipe Import**: Import recipes from URLs
- **Meal Sharing**: Share meal plans with friends
- **Integration**: Connect with fitness apps
- **Offline Mode**: Access data without internet
- **Multi-language**: Support for multiple languages

### Technical Features
- **Dark Mode**: Full theme support
- **Biometric Auth**: Secure login options
- **Cloud Sync**: Automatic data backup
- **Export Options**: PDF, CSV data export
- **Widgets**: Home screen widgets for quick access

## User Flow

1. **Onboarding**: Set personal goals and preferences
2. **Daily Use**: Scan foods, log meals, track progress
3. **Planning**: Schedule meals for the week
4. **Analysis**: Review progress and adjust goals
5. **Social**: Share achievements and meal plans

## MVP Features (Phase 1)
- User registration/login
- Basic meal logging
- Simple barcode scanning
- Daily calorie tracking
- Basic progress charts
- Profile management

## Future Enhancements
- AI meal recommendations
- Social features
- Advanced analytics
- Wearable integration
- Premium recipes database
