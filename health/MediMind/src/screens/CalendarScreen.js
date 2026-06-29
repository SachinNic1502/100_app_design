import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMedicationStore } from '../store/medicationStore';

const CalendarScreen = ({ navigation }) => {
  const { 
    medications, 
    reminders, 
    adherenceHistory,
    getAdherenceRate 
  } = useMedicationStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };
  
  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };
  
  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };
  
  const getMedicationsForDate = (date) => {
    const dateStr = date.toDateString();
    const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    
    return reminders
      .filter(reminder => {
        const medication = medications.find(m => m.id === reminder.medicationId);
        return medication && reminder.enabled && reminder.days.includes(dayOfWeek);
      })
      .map(reminder => {
        const medication = medications.find(m => m.id === reminder.medicationId);
        const adherence = adherenceHistory.find(a => 
          a.medicationId === reminder.medicationId && 
          (a.date instanceof Date ? a.date : new Date(a.date)).toDateString() === dateStr
        );
        
        return {
          ...reminder,
          medication,
          adherence,
        };
      })
      .sort((a, b) => a.time.localeCompare(b.time));
  };
  
  const getAdherenceForDate = (date) => {
    const dateStr = date.toDateString();
    const dayMedications = getMedicationsForDate(date);
    
    if (dayMedications.length === 0) return null;
    
    const takenCount = dayMedications.filter(med => 
      med.adherence && med.adherence.status === 'taken'
    ).length;
    
    const missedCount = dayMedications.filter(med => 
      med.adherence && med.adherence.status === 'missed'
    ).length;
    
    const total = dayMedications.length;
    const adherenceRate = (takenCount / total) * 100;
    
    return {
      taken: takenCount,
      missed: missedCount,
      total,
      rate: adherenceRate,
      status: adherenceRate === 100 ? 'perfect' : adherenceRate >= 80 ? 'good' : adherenceRate >= 50 ? 'fair' : 'poor',
    };
  };
  
  const getCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];
    
    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i);
      days.push(date);
    }
    
    return days;
  };
  
  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    if (direction === 'prev') {
      newMonth.setMonth(newMonth.getMonth() - 1);
    } else {
      newMonth.setMonth(newMonth.getMonth() + 1);
    }
    setCurrentMonth(newMonth);
  };
  
  const getAdherenceColor = (status) => {
    switch (status) {
      case 'perfect': return colors.success;
      case 'good': return colors.primary;
      case 'fair': return colors.warning;
      case 'poor': return colors.error;
      default: return colors.borderLight;
    }
  };
  
  const getAdherenceIcon = (status) => {
    switch (status) {
      case 'perfect': return '🟢';
      case 'good': return '🔵';
      case 'fair': return '🟡';
      case 'poor': return '🔴';
      default: return '⚪';
    }
  };
  
  const renderCalendarDay = (date) => {
    if (!date) {
      return <View style={styles.emptyDay} />;
    }
    
    const adherence = getAdherenceForDate(date);
    const isSelected = date.toDateString() === selectedDate.toDateString();
    const isToday = date.toDateString() === new Date().toDateString();
    const isCurrentMonth = date.getMonth() === currentMonth.getMonth();
    
    return (
      <TouchableOpacity
        style={[
          styles.calendarDay,
          isSelected && styles.selectedDay,
          isToday && styles.todayDay,
          !isCurrentMonth && styles.otherMonthDay,
        ]}
        onPress={() => setSelectedDate(date)}
      >
        <Text style={[
          styles.dayText,
          isSelected && styles.selectedDayText,
          isToday && styles.todayDayText,
          !isCurrentMonth && styles.otherMonthDayText,
        ]}>
          {date.getDate()}
        </Text>
        {adherence && (
          <Text style={styles.adherenceIcon}>
            {getAdherenceIcon(adherence.status)}
          </Text>
        )}
      </TouchableOpacity>
    );
  };
  
  const selectedDateMedications = getMedicationsForDate(selectedDate);
  const selectedDateAdherence = getAdherenceForDate(selectedDate);
  const monthAdherenceRate = getAdherenceRate(30);
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Calendar</Text>
            <Text style={styles.subtitle}>Track your medication schedule</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Month Navigation */}
          <View style={styles.monthNavigation}>
            <TouchableOpacity 
              style={styles.navBtn}
              onPress={() => navigateMonth('prev')}
            >
              <Text style={styles.navBtnText}>◀</Text>
            </TouchableOpacity>
            
            <Text style={styles.monthTitle}>
              {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </Text>
            
            <TouchableOpacity 
              style={styles.navBtn}
              onPress={() => navigateMonth('next')}
            >
              <Text style={styles.navBtnText}>▶</Text>
            </TouchableOpacity>
          </View>
          
          {/* Calendar Grid */}
          <View style={styles.calendarSection}>
            <View style={styles.weekDays}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <Text key={day} style={styles.weekDayText}>{day}</Text>
              ))}
            </View>
            
            <View style={styles.calendarGrid}>
              {getCalendarDays().map((date, index) => (
                <View key={index} style={styles.calendarDayContainer}>
                  {renderCalendarDay(date)}
                </View>
              ))}
            </View>
          </View>
          
          {/* Selected Date Details */}
          <View style={styles.selectedDateSection}>
            <Text style={styles.sectionTitle}>
              {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric',
                year: 'numeric'
              })}
            </Text>
            
            {selectedDateAdherence ? (
              <View style={styles.adherenceCard}>
                <View style={styles.adherenceHeader}>
                  <Text style={styles.adherenceTitle}>Daily Adherence</Text>
                  <Text style={[
                    styles.adherenceRate,
                    { color: getAdherenceColor(selectedDateAdherence.status) }
                  ]}>
                    {selectedDateAdherence.rate.toFixed(0)}%
                  </Text>
                </View>
                
                <View style={styles.adherenceStats}>
                  <View style={styles.adherenceStat}>
                    <Text style={styles.adherenceStatIcon}>{icons.taken}</Text>
                    <Text style={styles.adherenceStatText}>
                      {selectedDateAdherence.taken} Taken
                    </Text>
                  </View>
                  <View style={styles.adherenceStat}>
                    <Text style={styles.adherenceStatIcon}>{icons.missed}</Text>
                    <Text style={styles.adherenceStatText}>
                      {selectedDateAdherence.missed} Missed
                    </Text>
                  </View>
                  <View style={styles.adherenceStat}>
                    <Text style={styles.adherenceStatIcon}>{icons.medications}</Text>
                    <Text style={styles.adherenceStatText}>
                      {selectedDateAdherence.total} Total
                    </Text>
                  </View>
                </View>
              </View>
            ) : (
              <View style={styles.noMedicationsCard}>
                <Text style={styles.noMedicationsIcon}>{icons.medications}</Text>
                <Text style={styles.noMedicationsText}>No medications scheduled</Text>
                <Text style={styles.noMedicationsSubtext}>Enjoy your medication-free day!</Text>
              </View>
            )}
          </View>
          
          {/* Medications for Selected Date */}
          {selectedDateMedications.length > 0 && (
            <View style={styles.medicationsSection}>
              <Text style={styles.sectionTitle}>Scheduled Medications</Text>
              {selectedDateMedications.map((item) => (
                <View key={item.id} style={styles.medicationCard}>
                  <View style={styles.medicationHeader}>
                    <View style={styles.medicationInfo}>
                      <View style={[styles.colorDot, { backgroundColor: item.medication.color }]} />
                      <Text style={styles.medicationName}>{item.medication.name}</Text>
                      <Text style={styles.medicationDosage}>{item.medication.dosage}</Text>
                    </View>
                    <View style={styles.medicationStatus}>
                      {item.adherence ? (
                        <View style={[
                          styles.statusBadge,
                          { backgroundColor: item.adherence.status === 'taken' ? colors.success + '20' : colors.error + '20' }
                        ]}>
                          <Text style={[
                            styles.statusText,
                            { color: item.adherence.status === 'taken' ? colors.success : colors.error }
                          ]}>
                            {item.adherence.status === 'taken' ? '✓ Taken' : '✗ Missed'}
                          </Text>
                        </View>
                      ) : (
                        <View style={[styles.statusBadge, { backgroundColor: colors.upcoming + '20' }]}>
                          <Text style={[styles.statusText, { color: colors.upcoming }]}>
                            ⏰ Upcoming
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                  
                  <View style={styles.medicationDetails}>
                    <Text style={styles.timeText}>{formatTime(item.time)}</Text>
                    {item.medication.instructions && (
                      <Text style={styles.instructionsText}>{item.medication.instructions}</Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          )}
          
          {/* Monthly Overview */}
          <View style={styles.overviewSection}>
            <Text style={styles.sectionTitle}>Monthly Overview</Text>
            <View style={styles.overviewCard}>
              <View style={styles.overviewItem}>
                <Text style={styles.overviewLabel}>30-Day Adherence</Text>
                <Text style={[
                  styles.overviewValue,
                  { color: monthAdherenceRate >= 80 ? colors.success : monthAdherenceRate >= 50 ? colors.warning : colors.error }
                ]}>
                  {monthAdherenceRate.toFixed(1)}%
                </Text>
              </View>
              
              <View style={styles.legend}>
                <Text style={styles.legendTitle}>Adherence Legend:</Text>
                <View style={styles.legendItems}>
                  <View style={styles.legendItem}>
                    <Text style={styles.legendIcon}>🟢</Text>
                    <Text style={styles.legendText}>Perfect (100%)</Text>
                  </View>
                  <View style={styles.legendItem}>
                    <Text style={styles.legendIcon}>🔵</Text>
                    <Text style={styles.legendText}>Good (80-99%)</Text>
                  </View>
                  <View style={styles.legendItem}>
                    <Text style={styles.legendIcon}>🟡</Text>
                    <Text style={styles.legendText}>Fair (50-79%)</Text>
                  </View>
                  <View style={styles.legendItem}>
                    <Text style={styles.legendIcon}>🔴</Text>
                    <Text style={styles.legendText}>Poor (0-49%)</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>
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
    paddingTop: 20,
    paddingBottom: 30,
  },
  headerContent: {
    padding: spacing.lg,
  },
  title: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  monthNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.md,
    ...layout.shadow,
  },
  navBtn: {
    padding: spacing.sm,
  },
  navBtnText: {
    fontSize: fontSize.lg,
    color: colors.primary,
  },
  monthTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  calendarSection: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    ...layout.shadow,
  },
  weekDays: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  weekDayText: {
    flex: 1,
    textAlign: 'center',
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarDayContainer: {
    width: '14.28%',
    aspectRatio: 1,
  },
  emptyDay: {
    flex: 1,
  },
  calendarDay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: dimensions.borderRadius,
    marginHorizontal: 1,
    marginVertical: 1,
  },
  selectedDay: {
    backgroundColor: colors.primary,
  },
  todayDay: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  otherMonthDay: {
    opacity: 0.3,
  },
  dayText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
  },
  selectedDayText: {
    color: colors.textLight,
    fontWeight: 'bold',
  },
  todayDayText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  otherMonthDayText: {
    color: colors.textMuted,
  },
  adherenceIcon: {
    fontSize: 10,
    marginTop: 2,
  },
  selectedDateSection: {
    marginBottom: spacing.xl,
  },
  adherenceCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  adherenceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  adherenceTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  adherenceRate: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
  },
  adherenceStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  adherenceStat: {
    alignItems: 'center',
    flex: 1,
  },
  adherenceStatIcon: {
    fontSize: 20,
    marginBottom: spacing.xs,
  },
  adherenceStatText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  noMedicationsCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  noMedicationsIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  noMedicationsText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  noMedicationsSubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  medicationsSection: {
    marginBottom: spacing.xl,
  },
  medicationCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  medicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  medicationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.md,
  },
  medicationName: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginRight: spacing.sm,
  },
  medicationDosage: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  medicationStatus: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  statusText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  medicationDetails: {
    gap: spacing.xs,
  },
  timeText: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: colors.primary,
  },
  instructionsText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  overviewSection: {
    marginBottom: spacing.xl,
  },
  overviewCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  overviewItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  overviewLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  overviewValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
  },
  legend: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  legendTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  legendItems: {
    gap: spacing.xs,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  legendIcon: {
    fontSize: 16,
  },
  legendText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});

export default CalendarScreen;
