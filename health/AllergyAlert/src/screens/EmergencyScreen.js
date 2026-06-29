import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
  Linking,
  Vibration,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useAllergyStore } from '../store/allergyStore';

const EmergencyScreen = ({ navigation }) => {
  const { 
    emergencyContacts, 
    getPrimaryEmergencyContact,
    getSevereAllergies,
    profile,
    toggleEmergencyMode,
    settings 
  } = useAllergyStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const primaryContact = getPrimaryEmergencyContact();
  const severeAllergies = getSevereAllergies();

  const handleEmergencyCall = (phoneNumber) => {
    Alert.alert(
      'Emergency Call',
      `Call ${phoneNumber}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call', 
          style: 'destructive',
          onPress: () => {
            Vibration.vibrate([100, 100, 100]);
            Linking.openURL(`tel:${phoneNumber}`);
          }
        },
      ]
    );
  };

  const activateEmergencyMode = () => {
    Alert.alert(
      'Activate Emergency Mode',
      'This will alert your emergency contacts and display critical allergy information. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Activate', 
          style: 'destructive',
          onPress: () => {
            toggleEmergencyMode();
            Vibration.vibrate([200, 100, 200, 100, 200]);
            Alert.alert(
              'Emergency Mode Activated',
              'Your emergency contacts have been notified and critical information is now displayed.'
            );
          }
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Emergency Header */}
        <LinearGradient colors={[colors.error, colors.primary]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerIcon}>{icons.emergency}</Text>
            <Text style={styles.headerTitle}>Emergency</Text>
            <Text style={styles.headerSubtitle}>Quick access to help and critical information</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { 
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }]
          }
        ]}>
          {/* Emergency SOS Button */}
          <TouchableOpacity 
            style={styles.sosButton}
            onPress={activateEmergencyMode}
          >
            <View style={styles.sosIconContainer}>
              <Text style={styles.sosIcon}>{icons.alert}</Text>
            </View>
            <Text style={styles.sosText}>ACTIVATE EMERGENCY MODE</Text>
            <Text style={styles.sosSubtext}>Tap to alert emergency contacts</Text>
          </TouchableOpacity>

          {/* Severe Allergies Card */}
          {severeAllergies.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>⚠️ Critical Allergies</Text>
              <View style={styles.allergiesCard}>
                {severeAllergies.map((allergy) => (
                  <View key={allergy.id} style={styles.allergyItem}>
                    <Text style={styles.allergyIcon}>
                      {allergy.severity === 'lifeThreatening' ? '🔴' : '🟠'}
                    </Text>
                    <View style={styles.allergyInfo}>
                      <Text style={styles.allergyName}>{allergy.name}</Text>
                      <Text style={styles.allergySeverity}>{allergy.severity}</Text>
                      {allergy.symptoms.length > 0 && (
                        <View style={styles.symptomsContainer}>
                          <Text style={styles.symptomsLabel}>Symptoms:</Text>
                          <Text style={styles.symptomsText}>
                            {allergy.symptoms.join(', ')}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Emergency Contacts */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Emergency Contacts</Text>
            
            {primaryContact && (
              <View style={styles.primaryContactCard}>
                <View style={styles.primaryBadge}>
                  <Text style={styles.primaryBadgeText}>PRIMARY</Text>
                </View>
                <View style={styles.contactHeader}>
                  <Text style={styles.contactIcon}>{icons.phone}</Text>
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactName}>{primaryContact.name}</Text>
                    <Text style={styles.contactPhone}>{primaryContact.phone}</Text>
                    <Text style={styles.contactRelation}>{primaryContact.relationship}</Text>
                  </View>
                </View>
                <TouchableOpacity 
                  style={styles.callButton}
                  onPress={() => handleEmergencyCall(primaryContact.phone)}
                >
                  <Text style={styles.callIcon}>{icons.emergency}</Text>
                  <Text style={styles.callButtonText}>Call Now</Text>
                </TouchableOpacity>
              </View>
            )}

            {emergencyContacts.filter(c => !c.isPrimary).map((contact) => (
              <View key={contact.id} style={styles.contactCard}>
                <View style={styles.contactHeader}>
                  <Text style={styles.contactIconSmall}>{icons.phone}</Text>
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactNameSmall}>{contact.name}</Text>
                    <Text style={styles.contactPhoneSmall}>{contact.phone}</Text>
                    <Text style={styles.contactRelationSmall}>{contact.relationship}</Text>
                  </View>
                </View>
                <TouchableOpacity 
                  style={styles.callButtonSmall}
                  onPress={() => handleEmergencyCall(contact.phone)}
                >
                  <Text style={styles.callIconSmall}>{icons.phone}</Text>
                </TouchableOpacity>
              </View>
            ))}

            <TouchableOpacity 
              style={styles.addContactButton}
              onPress={() => navigation.navigate('AddContact')}
            >
              <Text style={styles.addIcon}>{icons.add}</Text>
              <Text style={styles.addText}>Add Emergency Contact</Text>
            </TouchableOpacity>
          </View>

          {/* Medical Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Medical Information</Text>
            <View style={styles.medicalCard}>
              {profile.bloodType && (
                <View style={styles.medicalItem}>
                  <Text style={styles.medicalIcon}>{icons.cross}</Text>
                  <View style={styles.medicalInfo}>
                    <Text style={styles.medicalLabel}>Blood Type</Text>
                    <Text style={styles.medicalValue}>{profile.bloodType}</Text>
                  </View>
                </View>
              )}
              
              {profile.doctor?.name && (
                <View style={styles.medicalItem}>
                  <Text style={styles.medicalIcon}>{icons.doctor}</Text>
                  <View style={styles.medicalInfo}>
                    <Text style={styles.medicalLabel}>Primary Doctor</Text>
                    <Text style={styles.medicalValue}>{profile.doctor.name}</Text>
                    <Text style={styles.medicalSubvalue}>{profile.doctor.phone}</Text>
                  </View>
                </View>
              )}

              {profile.medicalConditions?.length > 0 && (
                <View style={styles.medicalItem}>
                  <Text style={styles.medicalIcon}>{icons.info}</Text>
                  <View style={styles.medicalInfo}>
                    <Text style={styles.medicalLabel}>Medical Conditions</Text>
                    <Text style={styles.medicalValue}>
                      {profile.medicalConditions.join(', ')}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          {/* Emergency Instructions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Emergency Instructions</Text>
            <View style={styles.instructionsCard}>
              <View style={styles.instructionItem}>
                <Text style={styles.instructionNumber}>1</Text>
                <Text style={styles.instructionText}>
                  If experiencing severe allergic reaction, call emergency services immediately.
                </Text>
              </View>
              <View style={styles.instructionItem}>
                <Text style={styles.instructionNumber}>2</Text>
                <Text style={styles.instructionText}>
                  Use epinephrine auto-injector if prescribed and available.
                </Text>
              </View>
              <View style={styles.instructionItem}>
                <Text style={styles.instructionNumber}>3</Text>
                <Text style={styles.instructionText}>
                  Contact your emergency contacts using the buttons above.
                </Text>
              </View>
              <View style={styles.instructionItem}>
                <Text style={styles.instructionNumber}>4</Text>
                <Text style={styles.instructionText}>
                  Stay calm and lie down with legs elevated if possible.
                </Text>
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
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.sm,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  sosButton: {
    backgroundColor: colors.error,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.xl,
    ...layout.shadowLarge,
  },
  sosIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  sosIcon: {
    fontSize: 40,
  },
  sosText: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  sosSubtext: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  allergiesCard: {
    backgroundColor: colors.error + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.error + '30',
  },
  allergyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  allergyIcon: {
    fontSize: 24,
    marginRight: spacing.md,
    marginTop: spacing.xs,
  },
  allergyInfo: {
    flex: 1,
  },
  allergyName: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.error,
    marginBottom: spacing.xs,
  },
  allergySeverity: {
    fontSize: fontSize.sm,
    color: colors.error,
    fontWeight: '500',
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  symptomsContainer: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.sm,
  },
  symptomsLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  symptomsText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  primaryContactCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  primaryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginBottom: spacing.md,
  },
  primaryBadgeText: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.surface,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  contactIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  contactPhone: {
    fontSize: fontSize.lg,
    color: colors.primary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  contactRelation: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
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
    fontSize: 20,
    color: colors.surface,
    marginRight: spacing.sm,
  },
  callButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.surface,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  contactIconSmall: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  contactNameSmall: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  contactPhoneSmall: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  contactRelationSmall: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  callButtonSmall: {
    backgroundColor: colors.success,
    borderRadius: dimensions.borderRadius,
    padding: spacing.sm,
    minWidth: 44,
    alignItems: 'center',
  },
  callIconSmall: {
    fontSize: 16,
    color: colors.surface,
  },
  addContactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.info + '20',
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginTop: spacing.sm,
    borderWidth: 1,
    borderColor: colors.info,
    borderStyle: 'dashed',
  },
  addIcon: {
    fontSize: 20,
    color: colors.info,
    marginRight: spacing.sm,
  },
  addText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.info,
  },
  medicalCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  medicalItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  medicalIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  medicalInfo: {
    flex: 1,
  },
  medicalLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  medicalValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  medicalSubvalue: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  instructionsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  instructionNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.surface,
    textAlign: 'center',
    lineHeight: 24,
  },
  instructionText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    lineHeight: 20,
  },
});

export default EmergencyScreen;
