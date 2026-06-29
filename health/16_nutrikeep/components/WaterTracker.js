import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import TextIcon from './TextIcon';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { icons } from '../constants/icons';
import responsive, { spacing, fontSize, dimensions, layout } from '../constants/responsive';

const WaterTracker = ({ current, goal, onAddWater }) => {
  const percentage = (current / goal) * 100;
  const remainingGlasses = goal - current;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <TextIcon name={icons.waterDrop} size={responsive.iconSize.md} color={colors.info} />
          <Text style={styles.title}>Water Intake</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={onAddWater}>
          <TextIcon name={icons.add} size={responsive.iconSize.sm} color={colors.white} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{current}</Text>
          <Text style={styles.statLabel}>glasses</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{remainingGlasses}</Text>
          <Text style={styles.statLabel}>to go</Text>
        </View>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${Math.min(percentage, 100)}%` }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>{Math.round(percentage)}%</Text>
      </View>

      <View style={styles.glassesContainer}>
        {Array.from({ length: goal }, (_, index) => (
          <View 
            key={index} 
            style={[
              styles.glass, 
              index < current ? styles.glassFilled : styles.glassEmpty
            ]}
          >
            <TextIcon 
              name={icons.waterDrop} 
              size={responsive.iconSize.sm} 
              color={index < current ? colors.info : colors.textSecondary} 
            />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: responsive.padding.xlarge,
    borderRadius: responsive.dimensions.borderRadius,
    ...layout.shadow,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsive.padding.md,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: responsive.fontSize.xl,
    fontWeight: '500',
    color: colors.textPrimary,
    marginLeft: responsive.spacing.sm,
  },
  addButton: {
    width: responsive.dimensions.buttonHeight / 1.5,
    height: responsive.dimensions.buttonHeight / 1.5,
    borderRadius: responsive.dimensions.buttonHeight / 3,
    backgroundColor: colors.info,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: responsive.padding.md,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: responsive.fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
    marginTop: responsive.spacing.xs,
  },
  divider: {
    width: 1,
    height: responsive.verticalScale(40),
    backgroundColor: colors.border,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsive.padding.md,
  },
  progressBar: {
    flex: 1,
    height: responsive.verticalScale(8),
    backgroundColor: colors.border,
    borderRadius: responsive.verticalScale(4),
    marginRight: responsive.spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.info,
    borderRadius: responsive.verticalScale(4),
  },
  progressText: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  glassesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  glass: {
    width: responsive.dimensions.buttonHeight / 1.5,
    height: responsive.dimensions.buttonHeight / 1.5,
    borderRadius: responsive.dimensions.buttonHeight / 3,
    justifyContent: 'center',
    alignItems: 'center',
    margin: responsive.spacing.xs,
  },
  glassFilled: {
    backgroundColor: `${colors.info}20`,
  },
  glassEmpty: {
    backgroundColor: `${colors.border}30`,
  },
});

export default WaterTracker;
