import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { icons } from '../constants/icons';
import responsive, { spacing, fontSize, dimensions, layout } from '../constants/responsive';
import TextIcon from '../components/TextIcon';

const { width } = Dimensions.get('window');

const ProgressScreen = () => {
  const [selectedTab, setSelectedTab] = useState('weight');

  const weightData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [180, 179.5, 179.8, 179.2, 178.9, 178.5, 178.3],
        color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const calorieData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [1950, 2100, 1850, 2000, 1900, 2200, 2050],
        color: (opacity = 1) => `rgba(255, 107, 53, ${opacity})`,
      },
    ],
  };

  const achievements = [
    { id: 1, name: '7-Day Streak', icon: icons.localFireDepartment, earned: true, color: colors.primary },
    { id: 2, name: 'Goal Crusher', icon: icons.emojiEvents, earned: true, color: colors.primary },
    { id: 3, name: 'Healthy Eater', icon: icons.restaurant, earned: false, color: colors.textSecondary },
    { id: 4, name: 'Weight Loss', icon: icons.trendingDown, earned: true, color: colors.primary },
  ];

  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 1,
    color: (opacity = 1) => colors.textPrimary,
    labelColor: (opacity = 1) => colors.textSecondary,
    style: {
      borderRadius: responsive.dimensions.borderRadius,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: colors.primary,
    },
    propsForBackgroundLines: {
      strokeDasharray: '', // solid lines
      stroke: colors.border,
      strokeWidth: 1,
    },
  };

  const renderChart = () => {
    if (selectedTab === 'weight') {
      return (
        <LineChart
          data={weightData}
          width={width - responsive.padding.container * 2}
          height={responsive.verticalScale(200)}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      );
    } else {
      return (
        <BarChart
          data={calorieData}
          width={width - responsive.padding.container * 2}
          height={responsive.verticalScale(200)}
          chartConfig={{
            ...chartConfig,
            color: (opacity = 1) => `rgba(255, 107, 53, ${opacity})`,
          }}
          style={styles.chart}
        />
      );
    }
  };

  const renderAchievement = (achievement) => (
    <View key={achievement.id} style={styles.achievementCard}>
      <View style={[
        styles.achievementIcon,
        { backgroundColor: achievement.earned ? colors.primary : colors.border }
      ]}>
        <TextIcon 
          name={achievement.icon} 
          size={responsive.iconSize.lg} 
          color={achievement.earned ? colors.white : colors.textSecondary} 
        />
      </View>
      <Text style={[
        styles.achievementName,
        { color: achievement.earned ? colors.textPrimary : colors.textSecondary }
      ]}>
        {achievement.name}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Progress Tracking</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <TextIcon name={icons.settings} size={responsive.iconSize.lg} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
        {['weight', 'calories', 'measurements'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              selectedTab === tab && styles.activeTab
            ]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[
              styles.tabText,
              selectedTab === tab && styles.activeTabText
            ]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stats Summary */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>-1.7</Text>
            <Text style={styles.statLabel}>lbs this week</Text>
            <TextIcon name={icons.trendingDown} size={responsive.iconSize.md} color={colors.primary} />
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>2,014</Text>
            <Text style={styles.statLabel}>avg calories</Text>
            <TextIcon name={icons.localFireDepartment} size={responsive.iconSize.md} color={colors.primary} />
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>7</Text>
            <Text style={styles.statLabel}>day streak</Text>
            <TextIcon name={icons.emojiEvents} size={responsive.iconSize.md} color={colors.primary} />
          </View>
        </View>

        {/* Chart Section */}
        <View style={styles.chartSection}>
          <View style={styles.chartTabs}>
            <TouchableOpacity
              style={[
                styles.chartTab,
                selectedTab === 'weight' && styles.chartTabActive
              ]}
              onPress={() => setSelectedTab('weight')}
            >
              <Text style={[
                styles.chartTabText,
                selectedTab === 'weight' && styles.chartTabTextActive
              ]}>
                Weight
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.chartTab,
                selectedTab === 'calories' && styles.chartTabActive
              ]}
              onPress={() => setSelectedTab('calories')}
            >
              <Text style={[
                styles.chartTabText,
                selectedTab === 'calories' && styles.chartTabTextActive
              ]}>
                Calories
              </Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.chartContainer}>
            {renderChart()}
          </View>
        </View>

        {/* Achievements Section */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsGrid}>
            {achievements.map(renderAchievement)}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: responsive.spacing.xxl,
    paddingHorizontal: responsive.padding.container,
    borderBottomLeftRadius: responsive.dimensions.xxlBorderRadius,
    borderBottomRightRadius: responsive.dimensions.xxlBorderRadius,
  },
  headerTitle: {
    fontSize: responsive.fontSize.xxl,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: responsive.spacing.sm,
  },
  headerSubtitle: {
    fontSize: responsive.fontSize.base,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: responsive.padding.container,
    marginTop: responsive.spacing.md,
  },
  statCard: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingVertical: responsive.padding.xlarge,
    paddingHorizontal: responsive.padding.large,
    borderRadius: responsive.dimensions.borderRadius,
    minWidth: width * 0.25,
    ...layout.shadow,
  },
  statValue: {
    fontSize: responsive.fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: responsive.spacing.xs,
  },
  statLabel: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: responsive.spacing.sm,
  },
  chartSection: {
    margin: responsive.padding.container,
    backgroundColor: colors.surface,
    borderRadius: responsive.dimensions.borderRadius,
    padding: responsive.padding.large,
    ...layout.shadow,
  },
  chartTabs: {
    flexDirection: 'row',
    marginBottom: responsive.spacing.lg,
  },
  chartTab: {
    flex: 1,
    paddingVertical: responsive.padding.sm,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  chartTabActive: {
    borderBottomColor: colors.primary,
  },
  chartTabText: {
    fontSize: responsive.fontSize.base,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  chartTabTextActive: {
    color: colors.primary,
  },
  chartContainer: {
    alignItems: 'center',
  },
  chart: {
    marginVertical: responsive.spacing.sm,
    borderRadius: responsive.dimensions.borderRadius,
  },
  achievementsSection: {
    padding: responsive.padding.container,
  },
  sectionTitle: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: responsive.spacing.md,
  },
  achievementsGrid: {
    width: '100%',
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    marginBottom: 8,
  },
  goalProgressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  goalProgressText: {
    fontSize: typography.caption,
    color: colors.textSecondary,
  },
  achievementsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementItem: {
    width: '48%',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  achievementName: {
    fontSize: typography.caption,
    fontWeight: '500',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: typography.caption,
    color: colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
});

export default ProgressScreen;
