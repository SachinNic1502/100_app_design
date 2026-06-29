import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useVitalsStore } from '../store/vitalsStore';
import TextIcon from '../components/TextIcon';

const AlertsScreen = () => {
  const { alerts, alertEnabled, toggleAlerts, clearAlert, clearAllAlerts } = useVitalsStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const getAlertIcon = (type) => {
    switch (type) {
      case 'heartRate': return icons.heart;
      case 'bp': return icons.bloodPressure;
      case 'oxygen': return icons.oxygen;
      default: return icons.info;
    }
  };
  
  const getAlertColor = (severity) => {
    switch (severity) {
      case 'danger': return colors.error;
      case 'warning': return colors.warning;
      default: return colors.info;
    }
  };
  
  const unreadCount = alerts.length;
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.warning, colors.error]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Alerts</Text>
            <Text style={styles.subtitle}>Health notifications & warnings</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Alert Toggle */}
          <View style={styles.toggleCard}>
            <View style={styles.toggleInfo}>
              <TextIcon name={alertEnabled ? icons.bell : icons.bellMute} size={28} color={alertEnabled ? colors.primary : colors.textMuted} />
              <View>
                <Text style={styles.toggleTitle}>Health Alerts</Text>
                <Text style={styles.toggleSubtitle}>
                  {alertEnabled ? `${unreadCount} active alerts` : 'Alerts are disabled'}
                </Text>
              </View>
            </View>
            <Switch
              value={alertEnabled}
              onValueChange={toggleAlerts}
              trackColor={{ false: colors.border, true: colors.primaryLight }}
              thumbColor={alertEnabled ? colors.primary : colors.textMuted}
            />
          </View>
          
          {/* Alerts List */}
          <View style={styles.alertsSection}>
            <View style={styles.alertsHeader}>
              <Text style={styles.sectionTitle}>Recent Alerts</Text>
              {alerts.length > 0 && (
                <TouchableOpacity onPress={clearAllAlerts}>
                  <Text style={styles.clearAll}>Clear All</Text>
                </TouchableOpacity>
              )}
            </View>
            
            {alerts.length === 0 ? (
              <View style={styles.emptyCard}>
                <TextIcon name={icons.check} size={48} color={colors.success} />
                <Text style={styles.emptyTitle}>All Clear!</Text>
                <Text style={styles.emptyText}>
                  No health alerts at the moment. Keep monitoring your vitals.
                </Text>
              </View>
            ) : (
              alerts.map((alert) => (
                <View 
                  key={alert.id} 
                  style={[
                    styles.alertCard,
                    { borderLeftColor: getAlertColor(alert.severity), borderLeftWidth: 4 }
                  ]}
                >
                  <View style={styles.alertIcon}>
                    <TextIcon 
                      name={getAlertIcon(alert.type)} 
                      size={24} 
                      color={getAlertColor(alert.severity)} 
                    />
                  </View>
                  <View style={styles.alertContent}>
                    <Text style={styles.alertMessage}>{alert.message}</Text>
                    <Text style={styles.alertTime}>
                      {new Date(alert.timestamp).toLocaleString()}
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.dismissBtn}
                    onPress={() => clearAlert(alert.id)}
                  >
                    <TextIcon name={icons.close} size={18} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>
          
          {/* Tips Section */}
          <View style={styles.tipsSection}>
            <Text style={styles.sectionTitle}>Health Tips</Text>
            <View style={styles.tipCard}>
              <TextIcon name={icons.lightbulb} size={20} color={colors.warning} />
              <Text style={styles.tipText}>
                High blood pressure often has no symptoms. Regular monitoring is key.
              </Text>
            </View>
            <View style={styles.tipCard}>
              <TextIcon name={icons.heart} size={20} color={colors.heartRate} />
              <Text style={styles.tipText}>
                Normal resting heart rate for adults is 60-100 BPM.
              </Text>
            </View>
            <View style={styles.tipCard}>
              <TextIcon name={icons.oxygen} size={20} color={colors.oxygen} />
              <Text style={styles.tipText}>
                Oxygen levels below 90% require immediate medical attention.
              </Text>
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
  toggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  toggleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  toggleTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  toggleSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  alertsSection: {
    marginTop: spacing.xl,
  },
  alertsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  clearAll: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: '600',
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.xxl,
    alignItems: 'center',
    ...layout.shadow,
  },
  emptyTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.success,
    marginTop: spacing.md,
  },
  emptyText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  alertIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  alertContent: {
    flex: 1,
  },
  alertMessage: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  alertTime: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  dismissBtn: {
    padding: spacing.xs,
  },
  tipsSection: {
    marginTop: spacing.xl,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.sm,
    ...layout.shadow,
  },
  tipText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});

export default AlertsScreen;
