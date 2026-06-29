import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../constants/theme';
import { icons } from '../constants/icons';

const TextIcon = ({ name, size = 20, color = colors.textPrimary, style }) => {
  // If name is already an emoji (exists in values), use it directly
  // Otherwise look it up as a key in icons
  const iconValue = Object.values(icons).includes(name) ? name : icons[name];
  const icon = iconValue || '❓';
  
  return (
    <Text style={[styles.icon, { fontSize: size, color: color }, style]}>
      {icon}
    </Text>
  );
};

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
  },
});

export default TextIcon;
