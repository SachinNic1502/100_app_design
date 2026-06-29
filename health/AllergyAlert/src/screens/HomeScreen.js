import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useAllergyStore } from '../store/allergyStore';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { 
    profile, 
    allergies, 
    scanHistory, 
    emergencyContacts,
    getSevereAllergies,
    getPrimaryEmergencyContact,
    toggleEmergencyMode,
    settings 
  } = useAllergyStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const severeAllergies = getSevereAllergies();
  const primaryContact = getPrimaryEmergencyContact();
  const recentScans = scanHistory.slice(0, 3);

  const handleEmergencyPress = () => {
    Alert.alert(
      'Emergency Mode',
      'This will activate emergency mode and notify your emergency contacts. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Activate', 
          style: 'destructive',
          onPress: () => {
            toggleEmergencyMode();
            // In a real app, this would trigger emergency notifications
            Alert.alert('Emergency Mode Activated', 'Emergency contacts have been notified.');
          }
        },
      ]
    );
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[
            styles.headerContent,
            { opacity: fadeAnim }
          ]}>
            <View style={styles.greetingContainer}>
              <Text style={styles.greeting}>{getGreeting()}</Text>
              <Text style={styles.title}>{profile.name || 'Welcome'}</Text>
              <Text style={styles.subtitle}>Your Allergy Safety Companion</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.emergencyButton}
              onPress={handleEmergencyPress}
            >
              <Text style={styles.emergencyIcon}>{icons.emergency}</Text>
              <Text style={styles.emergencyText}>SOS</Text>
            </TouchableOpacity>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}>
          {/* Quick Stats */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Safety Overview</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>{icons.warning}</Text>
                <Text style={styles.statValue}>{severeAllergies.length}</Text>
                <Text style={styles.statLabel}>Severe</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>{icons.safe}</Text>
                <Text style={styles.statValue}>{allergies.length}</Text>
                <Text style={styles.statLabel}>Total</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>{icons.scan}</Text>
                <Text style={styles.statValue}>{scanHistory.length}</Text>
                <Text style={styles.statLabel}>Scans</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>{icons.phone}</Text>
                <Text style={styles.statValue}>{emergencyContacts.length}</Text>
                <Text style={styles.statLabel}>Contacts</Text>
              </View>
            </View>
          </View>

          {/* Severe Allergies Alert */}
          {severeAllergies.length > 0 && (
            <View style={styles.alertSection}>
              <Text style={styles.sectionTitle}>⚠️ Severe Allergies</Text>
              <View style={styles.alertCard}>
                {severeAllergies.map((allergy) => (
                  <View key={allergy.id} style={styles.allergyItem}>
                    <Text style={styles.allergyIcon}>
                      {allergy.severity === 'lifeThreatening' ? icons.lifeThreatening : icons.severe}
                    </Text>
                    <View style={styles.allergyInfo}>
                      <Text style={styles.allergyName}>{allergy.name}</Text>
                      <Text style={styles.allergySeverity}>{allergy.severity}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Quick Actions */}
          <View style={styles.actionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: colors.primary + '20' }]}
                onPress={() => navigation.navigate('Scan')}
              >
                <Text style={[styles.actionIcon, { color: colors.primary }]}>{icons.scan}</Text>
                <Text style={styles.actionTitle}>Scan Product</Text>
                <Text style={styles.actionSubtitle}>Check for allergens</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: colors.info + '20' }]}
                onPress={() => navigation.navigate('Allergies')}
              >
                <Text style={[styles.actionIcon, { color: colors.info }]}>{icons.peanut}</Text>
                <Text style={styles.actionTitle}>My Allergies</Text>
                <Text style={styles.actionSubtitle}>Manage allergies</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: colors.success + '20' }]}
                onPress={() => navigation.navigate('Emergency')}
              >
                <Text style={[styles.actionIcon, { color: colors.success }]}>{icons.emergency}</Text>
                <Text style={styles.actionTitle}>Emergency</Text>
                <Text style={styles.actionSubtitle}>Quick access</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: colors.warning + '20' }]}
                onPress={() => navigation.navigate('Profile')}
              >
                <Text style={[styles.actionIcon, { color: colors.warning }]}>{icons.profile}</Text>
                <Text style={styles.actionTitle}>Profile</Text>
                <Text style={styles.actionSubtitle}>Settings & info</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Recent Scans */}
          {recentScans.length > 0 && (
            <View style={styles.recentSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Scans</Text>
                <TouchableOpacity onPress={() => navigation.navigate('History')}>
                  <Text style={styles.viewAllText}>View All</Text>
                </TouchableOpacity>
              </View>
              {recentScans.map((scan) => (
                <View key={scan.id} style={styles.scanItem}>
                  <View style={styles.scanIcon}>
                    <Text style={scan.status === 'safe' ? styles.safeIcon : styles.unsafeIcon}>
                      {scan.status === 'safe' ? icons.safe : icons.danger}
                    </Text>
                  </View>
                  <View style={styles.scanInfo}>
                    <Text style={styles.scanName}>{scan.productName}</Text>
                    <Text style={styles.scanTime}>
                      {new Date(scan.scannedAt).toLocaleDateString()}
                    </Text>
                  </View>
                  <Text style={[
                    styles.scanStatus,
                    { color: scan.status === 'safe' ? colors.success : colors.error }
                  ]}>
                    {scan.status === 'safe' ? 'Safe' : 'Unsafe'}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Emergency Contact */}
          {primaryContact && (
            <View style={styles.contactSection}>
              <Text style={styles.sectionTitle}>Emergency Contact</Text>
              <View style={styles.contactCard}>
                <Text style={styles.contactName}>{primaryContact.name}</Text>
                <Text style={styles.contactPhone}>{primaryContact.phone}</Text>
                <Text style={styles.contactRelation}>{primaryContact.relationship}</Text>
                <TouchableOpacity style={styles.callButton}>
                  <Text style={styles.callIcon}>{icons.phone}</Text>
                  <Text style={styles.callText}>Call Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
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
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
  },
  emergencyButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: dimensions.borderRadiusXL,
    padding: spacing.md,
    minWidth: 60,
  },
  emergencyIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  emergencyText: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.surface,
  },
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  statsSection: {
    marginBottom: spacing.xl,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    ...layout.shadow,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  alertSection: {
    marginBottom: spacing.xl,
  },
  alertCard: {
    backgroundColor: colors.error + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.error + '30',
  },
  allergyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.error + '20',
  },
  allergyIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  allergyInfo: {
    flex: 1,
  },
  allergyName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  allergySeverity: {
    fontSize: fontSize.sm,
    color: colors.error,
    marginTop: spacing.xs,
  },
  actionsSection: {
    marginBottom: spacing.xl,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  actionCard: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  actionTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  actionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  recentSection: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  viewAllText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '600',
  },
  scanItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  scanIcon: {
    marginRight: spacing.md,
  },
  safeIcon: {
    fontSize: 24,
    color: colors.success,
  },
  unsafeIcon: {
    fontSize: 24,
    color: colors.error,
  },
  scanInfo: {
    flex: 1,
  },
  scanName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  scanTime: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  scanStatus: {
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  contactSection: {
    marginBottom: spacing.xl,
  },
  contactCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  contactName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  contactPhone: {
    fontSize: fontSize.base,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  contactRelation: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.success,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
  },
  callIcon: {
    fontSize: 18,
    color: colors.surface,
    marginRight: spacing.sm,
  },
  callText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.surface,
  },
});

export default HomeScreen;
