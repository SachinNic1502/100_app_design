import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';

const { width } = Dimensions.get('window');

const MacroChart = ({ data }) => {
  const defaultData = [
    {
      name: 'Protein',
      population: 65,
      color: '#4CAF50',
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
    {
      name: 'Carbs',
      population: 180,
      color: '#FF9800',
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
    {
      name: 'Fat',
      population: 45,
      color: '#F44336',
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
  ];

  const chartData = data || defaultData;

  return (
    <View style={styles.container}>
      <PieChart
        data={chartData}
        width={width - 40}
        height={200}
        chartConfig={{
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
      
      <View style={styles.legendContainer}>
        {chartData.map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: item.color }]} />
            <Text style={styles.legendText}>
              {item.name}: {item.population}g
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 16,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingHorizontal: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: typography.caption,
    color: colors.textSecondary,
  },
});

export default MacroChart;
