import React from 'react';
import { Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../constants/colors';

const AppIcon = ({ name, size = 24, color = colors.textPrimary, style }) => {
  // Fallback text icons for when MaterialIcons don't load
  const fallbackIcons = {
    'home': '🏠',
    'restaurant': '🍽️',
    'qr-code-scanner': '📷',
    'trending-up': '📈',
    'person': '👤',
    'add': '+',
    'add-circle': '⊕',
    'edit': '✏️',
    'delete': '🗑️',
    'search': '🔍',
    'camera-alt': '📸',
    'free-breakfast': '🥐',
    'lunch-dining': '🍱',
    'dinner-dining': '🍽️',
    'opacity': '💧',
    'local-fire-department': '🔥',
    'fitness-center': '💪',
    'emoji-events': '🏆',
    'star': '⭐',
    'settings': '⚙️',
    'notifications': '🔔',
    'security': '🔒',
    'help': '❓',
    'info': 'ℹ️',
    'close': '✕',
    'arrow-back': '←',
    'chevron-right': '→',
    'share': '📤',
    'favorite': '❤️',
    'favorite-border': '🤍',
    'visibility': '👁️',
    'visibility-off': '👁️‍🗨️',
    'email': '✉️',
    'lock': '🔒',
    'person-add': '👤+',
    'logout': '🚪',
    'public': '🌐',
    'smartphone': '📱',
    'lightbulb-outline': '💡',
    'auto-awesome': '✨',
    'check': '✓',
    'error': '❌',
    'warning': '⚠️',
  };

  return (
    <Icon 
      name={name} 
      size={size} 
      color={color}
      style={[styles.icon, style]}
    />
  );
};

const styles = StyleSheet.create({
  icon: {
    // Ensure icons render properly
  },
});

export default AppIcon;
