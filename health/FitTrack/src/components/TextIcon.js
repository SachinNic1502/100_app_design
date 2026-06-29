import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../constants/theme';

const iconMap = {
  // Navigation
  home: '🏠',
  workouts: '💪',
  plans: '📋',
  progress: '📈',
  profile: '👤',
  
  // Actions
  play: '▶️',
  pause: '⏸️',
  stop: '⏹️',
  skip: '⏭️',
  add: '➕',
  check: '✅',
  
  // Exercise Types
  cardio: '🏃',
  strength: '🏋️',
  flexibility: '🧘',
  hiit: '🔥',
  yoga: '🧘‍♀️',
  running: '🏃',
  cycling: '🚴',
  swimming: '🏊',
  
  // Body Parts
  chest: '🦴',
  back: '🦴',
  shoulders: '🦴',
  arms: '💪',
  legs: '🦵',
  core: '🎯',
  fullBody: '🏃',
  
  // Stats
  trendingUp: '📈',
  trendingDown: '📉',
  calendar: '📅',
  clock: '🕐',
  timer: '⏱️',
  fire: '🔥',
  trophy: '🏆',
  medal: '🥇',
  star: '⭐',
  
  // Equipment
  dumbbell: '🏋️',
  barbell: '🏋️‍♂️',
  kettlebell: '🔔',
  machine: '⚙️',
  bodyweight: '🤸',
  resistanceBand: '🎯',
  
  // Intensity
  easy: '🟢',
  medium: '🟡',
  hard: '🔴',
  extreme: '⚫',
  
  // Social
  share: '📤',
  like: '❤️',
  comment: '💬',
  group: '👥',
  person: '👤',
  
  // UI
  close: '❌',
  edit: '✏️',
  delete: '🗑️',
  search: '🔍',
  filter: '🔽',
  sort: '📊',
  more: '⋯',
  chevronRight: '▶️',
  chevronLeft: '◀️',
  chevronDown: '🔽',
  
  // Settings
  settings: '⚙️',
  bell: '🔔',
  sound: '🔊',
  info: 'ℹ️',
  help: '❓',
  logout: '🚪',
};

const TextIcon = ({ name, size = 20, color = colors.textPrimary, style }) => {
  const icon = iconMap[name] || '❓';
  
  return (
    <Text style={[styles.icon, { fontSize: size, color: color }, style]}>
      {icon}
    </Text>
  );
};

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default TextIcon;
