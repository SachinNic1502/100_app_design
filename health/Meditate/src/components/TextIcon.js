import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../constants/theme';

const iconMap = {
  // Navigation
  home: '🏠',
  sessions: '🧘',
  library: '📚',
  stats: '📊',
  settings: '⚙️',
  
  // Meditation Actions
  play: '▶️',
  pause: '⏸️',
  stop: '⏹️',
  skip: '⏭️',
  replay: '🔄',
  
  // Breathing
  breathing: '💨',
  inhale: '⬇️',
  exhale: '⬆️',
  hold: '⏸️',
  
  // Time & Duration
  timer: '⏰',
  clock: '🕐',
  alarm: '⏰',
  
  // Sound & Audio
  volume: '🔊',
  mute: '🔇',
  headphones: '🎧',
  music: '🎵',
  waterDrop: '💧',
  waves: '🌊',
  park: '🌳',
  
  // Progress & Stats
  trendingUp: '📈',
  calendar: '📅',
  streak: '🔥',
  award: '🏆',
  
  // UI Actions
  close: '❌',
  add: '➕',
  edit: '✏️',
  delete: '🗑️',
  check: '✅',
  chevronRight: '➡️',
  chevronLeft: '⬅️',
  search: '🔍',
  
  // States
  favorite: '❤️',
  favoriteBorder: '🤍',
  bookmark: '🔖',
  bookmarkBorder: '📖',
  
  // Meditation Types
  mindfulness: '🧘',
  sleep: '😴',
  focus: '🎯',
  anxiety: '😌',
  gratitude: '🙏',
  selfImprovement: '🧘',
  healing: '💚',
  info: 'ℹ️',
};

const TextIcon = ({ name, size = 20, color = colors.textPrimary, style }) => {
  const icon = iconMap[name] || '❓';
  
  return (
    <Text 
      style={[
        styles.icon,
        {
          fontSize: size,
          color: color,
        },
        style
      ]}
    >
      {icon}
    </Text>
  );
};

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default TextIcon;
