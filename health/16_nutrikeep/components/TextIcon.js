import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

const TextIcon = ({ name, size = 24, color = colors.textPrimary, style }) => {
  // Text-based icons for when MaterialIcons don't work
  const textIcons = {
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

  const iconText = textIcons[name] || '?';

  return (
    <Text 
      style={[
        styles.textIcon, 
        { 
          fontSize: size * 0.8, // Make emoji slightly smaller than requested size
          color: color,
        },
        style
      ]}
    >
      {iconText}
    </Text>
  );
};

const styles = StyleSheet.create({
  textIcon: {
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});

export default TextIcon;
