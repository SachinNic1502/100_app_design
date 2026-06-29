import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';

const DailyTipCard = () => {
  const dailyTip = "Did you know? Eating protein with every meal can help you feel full longer and maintain stable energy levels throughout the day.";

  return (
    <LinearGradient
      colors={[colors.secondary, colors.secondaryDark]}
      style={styles.container}
    >
      <View style={styles.header}>
        <Icon name="lightbulb" size={24} color={colors.white} />
        <Text style={styles.title}>Daily Tip</Text>
      </View>
      
      <Text style={styles.tipText}>{dailyTip}</Text>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Stay healthy, stay happy!</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: typography.titles,
    fontWeight: '500',
    color: colors.white,
    marginLeft: 8,
  },
  tipText: {
    fontSize: typography.body,
    color: colors.white,
    lineHeight: 22,
    opacity: 0.95,
    marginBottom: 12,
  },
  footer: {
    alignItems: 'flex-end',
  },
  footerText: {
    fontSize: typography.caption,
    color: colors.white,
    opacity: 0.8,
    fontStyle: 'italic',
  },
});

export default DailyTipCard;
