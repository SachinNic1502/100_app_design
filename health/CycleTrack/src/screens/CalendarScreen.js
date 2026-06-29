import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useCycleStore } from '../store/cycleStore';

const { width } = Dimensions.get('window');

const CalendarScreen = () => {
  const { periods, symptoms, moods, addPeriod, addSymptom, addMood } = useCycleStore();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  };

  const getDataForDate = (dateStr) => {
    const period = periods.find(p => p.date === dateStr);
    const daySymptoms = symptoms.filter(s => s.date === dateStr);
    const dayMoods = moods.filter(m => m.date === dateStr);
    
    return { period, symptoms: daySymptoms, moods: dayMoods };
  };

  const isToday = (day) => {
    const today = new Date();
    return day === today.getDate() && 
           currentMonth.getMonth() === today.getMonth() && 
           currentMonth.getFullYear() === today.getFullYear();
  };

  const isSelected = (day) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return dateStr === selectedDate;
  };

  const hasPeriod = (day) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return periods.some(p => p.date === dateStr);
  };

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  const handleDayPress = (day) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(dateStr);
  };

  const days = getDaysInMonth(currentMonth);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const selectedData = getDataForDate(selectedDate);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Calendar Header */}
        <View style={styles.calendarHeader}>
          <TouchableOpacity onPress={() => navigateMonth(-1)}>
            <Text style={styles.navArrow}>{icons.back}</Text>
          </TouchableOpacity>
          <Text style={styles.monthTitle}>
            {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </Text>
          <TouchableOpacity onPress={() => navigateMonth(1)}>
            <Text style={styles.navArrow}>{icons.forward}</Text>
          </TouchableOpacity>
        </View>

        {/* Week Days Header */}
        <View style={styles.weekDaysHeader}>
          {weekDays.map((day, index) => (
            <Text key={index} style={styles.weekDayText}>{day}</Text>
          ))}
        </View>

        {/* Calendar Grid */}
        <View style={styles.calendarGrid}>
          {days.map((day, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.dayCell,
                day === null && styles.emptyCell,
                isToday(day) && styles.todayCell,
                isSelected(day) && styles.selectedCell,
                hasPeriod(day) && styles.periodCell,
              ]}
              onPress={() => day && handleDayPress(day)}
              disabled={day === null}
            >
              {day && (
                <>
                  <Text style={[
                    styles.dayText,
                    isToday(day) && styles.todayText,
                    isSelected(day) && styles.selectedText,
                    hasPeriod(day) && styles.periodText,
                  ]}>
                    {day}
                  </Text>
                  {hasPeriod(day) && (
                    <Text style={styles.periodDot}>{icons.period}</Text>
                  )}
                </>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Selected Date Info */}
        <View style={styles.dateInfoCard}>
          <Text style={styles.dateInfoTitle}>
            {new Date(selectedDate).toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' })}
          </Text>
          
          {selectedData.period ? (
            <View style={styles.dataSection}>
              <Text style={styles.dataLabel}>Period Flow</Text>
              <Text style={styles.dataValue}>
                {icons[selectedData.period.flow] || icons.period} {selectedData.period.flow}
              </Text>
            </View>
          ) : null}

          {selectedData.symptoms.length > 0 && (
            <View style={styles.dataSection}>
              <Text style={styles.dataLabel}>Symptoms</Text>
              <View style={styles.symptomsList}>
                {selectedData.symptoms.map((symptom, idx) => (
                  <View key={idx} style={styles.symptomTag}>
                    <Text style={styles.symptomIcon}>{icons[symptom.type] || icons.info}</Text>
                    <Text style={styles.symptomText}>{symptom.type}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {selectedData.moods.length > 0 && (
            <View style={styles.dataSection}>
              <Text style={styles.dataLabel}>Mood</Text>
              <View style={styles.moodList}>
                {selectedData.moods.map((mood, idx) => (
                  <View key={idx} style={styles.moodTag}>
                    <Text style={styles.moodIcon}>{icons[mood.mood] || icons.mood}</Text>
                    <Text style={styles.moodText}>{mood.mood}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Quick Log Buttons */}
          <View style={styles.quickLogButtons}>
            <TouchableOpacity style={styles.logButton}>
              <Text style={styles.logIcon}>{icons.add}</Text>
              <Text style={styles.logText}>Log Period</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.logButton}>
              <Text style={styles.logIcon}>{icons.symptoms}</Text>
              <Text style={styles.logText}>Symptom</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.logButton}>
              <Text style={styles.logIcon}>{icons.mood}</Text>
              <Text style={styles.logText}>Mood</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Legend */}
        <View style={styles.legendCard}>
          <Text style={styles.legendTitle}>Cycle Phases</Text>
          <View style={styles.legendItems}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.menstruation }]} />
              <Text style={styles.legendText}>Menstruation</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.follicular }]} />
              <Text style={styles.legendText}>Follicular</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.ovulation }]} />
              <Text style={styles.legendText}>Ovulation</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.luteal }]} />
              <Text style={styles.legendText}>Luteal</Text>
            </View>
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
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  navArrow: {
    fontSize: 24,
    color: colors.primary,
    padding: spacing.sm,
  },
  monthTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  weekDaysHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  weekDayText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '600',
    width: 40,
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.lg,
    backgroundColor: colors.card,
  },
  dayCell: {
    width: (width - spacing.lg * 2) / 7,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: dimensions.borderRadius,
    marginBottom: spacing.sm,
  },
  emptyCell: {
    backgroundColor: 'transparent',
  },
  todayCell: {
    backgroundColor: colors.primary + '20',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  selectedCell: {
    backgroundColor: colors.primary,
  },
  periodCell: {
    backgroundColor: colors.menstruation + '15',
  },
  dayText: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  todayText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  selectedText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
  periodText: {
    color: colors.menstruation,
  },
  periodDot: {
    fontSize: 8,
    position: 'absolute',
    bottom: 4,
  },
  dateInfoCard: {
    backgroundColor: colors.card,
    margin: spacing.lg,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
  },
  dateInfoTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  dataSection: {
    marginBottom: spacing.md,
  },
  dataLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  dataValue: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  symptomsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  symptomTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warning + '20',
    borderRadius: 20,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  symptomIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  symptomText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
  },
  moodList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  moodTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.info + '20',
    borderRadius: 20,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  moodIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  moodText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
  },
  quickLogButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  logButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.primary + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  logIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  logText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '600',
  },
  legendCard: {
    backgroundColor: colors.card,
    margin: spacing.lg,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
    marginTop: 0,
  },
  legendTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  legendItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.sm,
  },
  legendText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});

export default CalendarScreen;
