import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import TextIcon from './TextIcon';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { icons } from '../constants/icons';
import responsive, { spacing, fontSize, dimensions, layout } from '../constants/responsive';

const QuickAddButton = ({ icon, label, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.iconContainer}>
        <TextIcon name={icon} size={responsive.iconSize.lg} color={colors.primary} />
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: responsive.padding.md,
    borderRadius: responsive.dimensions.borderRadius,
    marginHorizontal: responsive.spacing.xs,
    ...layout.shadow,
  },
  iconContainer: {
    width: responsive.dimensions.buttonHeight,
    height: responsive.dimensions.buttonHeight,
    borderRadius: responsive.dimensions.buttonHeight / 2,
    backgroundColor: `${colors.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: responsive.spacing.sm,
  },
  label: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default QuickAddButton;
