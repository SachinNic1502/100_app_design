import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions } from '../constants/theme';
import { icons } from '../constants/icons';
import { useLendLensStore } from '../store/lendLensStore';

const PaymentsScreen = () => {
  const { loans } = useLendLensStore();
  
  const getAllPayments = () => {
    const allPayments: any[] = [];
    loans.forEach((loan: any) => {
      loan.payments.forEach((payment: any) => {
        allPayments.push({ payment, loan });
      });
    });
    return allPayments.sort((a, b) => new Date(b.payment.date).getTime() - new Date(a.payment.date).getTime());
  };

  const payments = getAllPayments();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView>
        <LinearGradient colors={[colors.primary, colors.primaryDark, colors.secondary]} style={styles.header}>
          <Text style={styles.headerTitle}>Payments</Text>
          <Text style={styles.headerSubtitle}>{payments.length} payments recorded</Text>
        </LinearGradient>
        <View style={styles.content}>
          {payments.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>{icons.money}</Text>
              <Text style={styles.emptyText}>No payments yet</Text>
            </View>
          ) : (
            payments.map(({ payment, loan }: any) => (
              <View key={payment.id} style={styles.card}>
                <Text style={styles.loanName}>{loan.name}</Text>
                <Text style={styles.amount}>${payment.amount.toFixed(2)}</Text>
                <Text style={styles.date}>{new Date(payment.date).toLocaleDateString()}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.xl, paddingBottom: spacing.xxl },
  headerTitle: { fontSize: fontSize.xxxl, fontWeight: 'bold', color: colors.textOnPrimary },
  headerSubtitle: { fontSize: fontSize.base, color: colors.textOnPrimary + 'CC', marginTop: spacing.xs },
  content: { padding: spacing.lg },
  empty: { alignItems: 'center', paddingVertical: spacing.xxxl },
  emptyIcon: { fontSize: 48, marginBottom: spacing.md },
  emptyText: { fontSize: fontSize.lg, color: colors.textSecondary },
  card: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  loanName: { fontSize: fontSize.base, fontWeight: '600', color: colors.textPrimary },
  amount: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.success },
  date: { fontSize: fontSize.sm, color: colors.textSecondary },
});

export default PaymentsScreen;
