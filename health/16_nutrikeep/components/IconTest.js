import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../constants/colors';

const IconTest = () => {
  const commonIcons = [
    'home',
    'person',
    'restaurant',
    'search',
    'add',
    'settings',
    'notifications',
    'trending-up',
    'opacity',
    'local-fire-department',
    'free-breakfast',
    'lunch-dining',
    'dinner-dining',
    'lock',
    'email',
    'visibility',
    'visibility-off',
    'arrow-back',
    'qr-code-scanner',
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Icon Test - MaterialIcons</Text>
      <Text style={styles.subtitle}>Testing common icons to see what works</Text>
      
      {commonIcons.map((iconName, index) => (
        <View key={index} style={styles.iconRow}>
          <Icon 
            name={iconName} 
            size={24} 
            color={colors.primary} 
            style={styles.icon}
          />
          <Text style={styles.iconName}>{iconName}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  icon: {
    marginRight: 16,
  },
  iconName: {
    fontSize: 14,
    color: colors.textPrimary,
  },
});

export default IconTest;
