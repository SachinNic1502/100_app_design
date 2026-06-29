import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useLendLensStore } from '../store/lendLensStore';

const AddLoanScreen = () => {
  const { addLoan } = useLendLensStore();
  const [loanType, setLoanType] = useState<'lent' | 'borrowed'>('lent');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');

  const handleAddLoan = () => {
    if (!name.trim() || !amount || !contactName.trim() || !dueDate) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const amountValue = parseFloat(amount);
    if (isNaN(amountValue) || amountValue <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    addLoan({
      name: name.trim(),
      amount: amountValue,
      type: loanType,
      status: 'active',
      dueDate: new Date(dueDate).toISOString(),
      contactName: contactName.trim(),
      contactPhone: contactPhone.trim() || undefined,
      notes: notes.trim() || undefined,
    });

    // Reset form
    setName('');
    setAmount('');
    setContactName('');
    setContactPhone('');
    setDueDate('');
    setNotes('');
    setLoanType('lent');

    Alert.alert('Success', 'Loan added successfully');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with gradient */}
        <LinearGradient 
          colors={[colors.primary, colors.primaryDark, colors.secondary]} 
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Add Loan</Text>
            <Text style={styles.headerSubtitle}>Create a new loan record</Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Loan Type Selection */}
          <Text style={styles.sectionTitle}>Loan Type</Text>
          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[styles.typeOption, loanType === 'lent' && styles.typeOptionActive]}
              onPress={() => setLoanType('lent')}
            >
              <Text style={[styles.typeOptionText, loanType === 'lent' && styles.typeOptionTextActive]}>
                {icons.person} Lent to someone
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.typeOption, loanType === 'borrowed' && styles.typeOptionActive]}
              onPress={() => setLoanType('borrowed')}
            >
              <Text style={[styles.typeOptionText, loanType === 'borrowed' && styles.typeOptionTextActive]}>
                {icons.users} Borrowed from someone
              </Text>
            </TouchableOpacity>
          </View>

          {/* Loan Details */}
          <Text style={styles.sectionTitle}>Loan Details</Text>
          
          <View style={styles.formField}>
            <Text style={styles.formLabel}>Loan Name *</Text>
            <TextInput
              style={styles.formInput}
              placeholder="e.g., Car loan from John"
              placeholderTextColor={colors.textTertiary}
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.formField}>
            <Text style={styles.formLabel}>Amount ($) *</Text>
            <TextInput
              style={styles.formInput}
              placeholder="e.g., 1000"
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
            />
          </View>

          <View style={styles.formField}>
            <Text style={styles.formLabel}>Contact Name *</Text>
            <TextInput
              style={styles.formInput}
              placeholder="e.g., John Doe"
              placeholderTextColor={colors.textTertiary}
              value={contactName}
              onChangeText={setContactName}
            />
          </View>

          <View style={styles.formField}>
            <Text style={styles.formLabel}>Contact Phone (optional)</Text>
            <TextInput
              style={styles.formInput}
              placeholder="e.g., +1 234 567 890"
              placeholderTextColor={colors.textTertiary}
              keyboardType="phone-pad"
              value={contactPhone}
              onChangeText={setContactPhone}
            />
          </View>

          <View style={styles.formField}>
            <Text style={styles.formLabel}>Due Date *</Text>
            <TextInput
              style={styles.formInput}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.textTertiary}
              value={dueDate}
              onChangeText={setDueDate}
            />
          </View>

          <View style={styles.formField}>
            <Text style={styles.formLabel}>Notes (optional)</Text>
            <TextInput
              style={[styles.formInput, styles.textArea]}
              placeholder="Add any additional notes..."
              placeholderTextColor={colors.textTertiary}
              multiline
              numberOfLines={3}
              value={notes}
              onChangeText={setNotes}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleAddLoan}>
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.submitButtonGradient}>
              <Text style={styles.submitButtonText}>{icons.add} Add Loan</Text>
            </LinearGradient>
          </TouchableOpacity>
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
  headerGradient: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: colors.textOnPrimary + 'CC',
    marginTop: spacing.xs,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  typeContainer: {
    flexDirection: 'row',
    marginBottom: spacing.xl,
  },
  typeOption: {
    flex: 1,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadiusLarge,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    marginHorizontal: spacing.xs,
  },
  typeOptionActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  typeOptionText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  typeOptionTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  formField: {
    marginBottom: spacing.lg,
  },
  formLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  formInput: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: spacing.lg,
  },
  submitButtonGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textOnPrimary,
  },
});

export default AddLoanScreen;
