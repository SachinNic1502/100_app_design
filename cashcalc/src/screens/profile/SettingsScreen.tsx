import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card, Input } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface SettingItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'toggle' | 'action' | 'navigation';
  value?: boolean;
  onPress?: () => void;
}

export const SettingsScreen: React.FC = () => {
  const theme = useTheme();
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);
  const [biometric, setBiometric] = useState(false);

  const handleThemeToggle = () => {
    setDarkMode(!darkMode);
    Alert.alert('Theme Changed', `Switched to ${!darkMode ? 'dark' : 'light'} mode`);
  };

  const handlePrinterSetup = () => {
    Alert.alert(
      'Printer Setup',
      'Configure Bluetooth printer settings',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Scan Printers', onPress: () => console.log('Scanning printers...') },
      ]
    );
  };

  const handleBackupSettings = () => {
    Alert.alert(
      'Backup Settings',
      'Configure automatic backup to cloud',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Configure', onPress: () => console.log('Opening backup settings...') },
      ]
    );
  };

  const handlePaymentIntegrations = () => {
    Alert.alert(
      'Payment Integrations',
      'Setup payment gateways and methods',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Configure', onPress: () => console.log('Opening payment settings...') },
      ]
    );
  };

  const handleExportData = () => {
    Alert.alert(
      'Export Data',
      'Export all business data',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Excel', onPress: () => console.log('Exporting to Excel...') },
        { text: 'PDF', onPress: () => console.log('Exporting to PDF...') },
      ]
    );
  };

  const handleSubscription = () => {
    Alert.alert(
      'Subscription',
      'Manage your CashCalc subscription',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Manage', onPress: () => console.log('Opening subscription...') },
      ]
    );
  };

  const handleAbout = () => {
    Alert.alert(
      'About CashCalc',
      'Version 1.0.0\n\nSmart Cash & Business Management System\n\n© 2024 CashCalc Technologies',
      [{ text: 'OK', style: 'default' }]
    );
  };

  const generalSettings: SettingItem[] = [
    {
      id: 'theme',
      title: 'Dark Theme',
      description: 'Switch between light and dark mode',
      icon: 'dark-mode',
      type: 'toggle',
      value: darkMode,
      onPress: handleThemeToggle,
    },
    {
      id: 'notifications',
      title: 'Push Notifications',
      description: 'Receive payment and stock alerts',
      icon: 'notifications',
      type: 'toggle',
      value: notifications,
      onPress: () => setNotifications(!notifications),
    },
    {
      id: 'biometric',
      title: 'Biometric Login',
      description: 'Use fingerprint or face unlock',
      icon: 'fingerprint',
      type: 'toggle',
      value: biometric,
      onPress: () => setBiometric(!biometric),
    },
  ];

  const businessSettings: SettingItem[] = [
    {
      id: 'printer',
      title: 'Printer Setup',
      description: 'Configure Bluetooth printer',
      icon: 'print',
      type: 'action',
      onPress: handlePrinterSetup,
    },
    {
      id: 'backup',
      title: 'Backup Settings',
      description: 'Automatic cloud backup',
      icon: 'cloud-upload',
      type: 'action',
      onPress: handleBackupSettings,
    },
    {
      id: 'payments',
      title: 'Payment Integrations',
      description: 'Setup payment gateways',
      icon: 'payment',
      type: 'action',
      onPress: handlePaymentIntegrations,
    },
  ];

  const dataSettings: SettingItem[] = [
    {
      id: 'export',
      title: 'Export Data',
      description: 'Download business data',
      icon: 'download',
      type: 'action',
      onPress: handleExportData,
    },
    {
      id: 'backup',
      title: 'Auto Backup',
      description: 'Daily automatic backup',
      icon: 'backup',
      type: 'toggle',
      value: autoBackup,
      onPress: () => setAutoBackup(!autoBackup),
    },
  ];

  const supportSettings: SettingItem[] = [
    {
      id: 'subscription',
      title: 'Subscription',
      description: 'Manage premium features',
      icon: 'workspace-premium',
      type: 'action',
      onPress: handleSubscription,
    },
    {
      id: 'help',
      title: 'Help & Support',
      description: 'Get help and contact support',
      icon: 'help',
      type: 'action',
      onPress: () => console.log('Opening help...'),
    },
    {
      id: 'about',
      title: 'About',
      description: 'App information and version',
      icon: 'info',
      type: 'action',
      onPress: handleAbout,
    },
  ];

  const SettingItemComponent = ({ item }: { item: SettingItem }) => (
    <TouchableOpacity
      style={[
          styles.settingItem,
          { backgroundColor: theme.colors.card }
        ] as any}
      onPress={item.onPress}
      disabled={item.type === 'toggle'}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.settingIcon, { backgroundColor: theme.colors.primary + '20' }]}>
          <Icon name={item.icon} size={24} color={theme.colors.primary} />
        </View>
        <View style={styles.settingInfo}>
          <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
            {item.title}
          </Text>
          <Text style={[styles.settingDescription, { color: theme.colors.textSecondary }]}>
            {item.description}
          </Text>
        </View>
      </View>
      
      {item.type === 'toggle' ? (
        <Switch
          value={item.value}
          onValueChange={item.onPress}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
          thumbColor={theme.colors.background}
        />
      ) : (
        <Icon name="chevron-right" size={20} color={theme.colors.textMuted} />
      )}
    </TouchableOpacity>
  );

  const SettingSection = ({ 
    title, 
    items 
  }: { 
    title: string; 
    items: SettingItem[]; 
  }) => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        {title}
      </Text>
      <Card padding={8} margin={8} radius={16}>
        {items.map((item) => (
          <SettingItemComponent key={item.id} item={item} />
        ))}
      </Card>
    </View>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={theme.colors.gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={[styles.title, { color: theme.colors.background }]}>
            Settings
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.background }]}>
            Manage your app preferences
          </Text>
        </View>
      </LinearGradient>

      {/* General Settings */}
      <SettingSection title="General" items={generalSettings} />

      {/* Business Settings */}
      <SettingSection title="Business" items={businessSettings} />

      {/* Data & Backup */}
      <SettingSection title="Data & Backup" items={dataSettings} />

      {/* Support */}
      <SettingSection title="Support" items={supportSettings} />

      {/* App Info */}
      <Card style={[styles.appInfoCard, { backgroundColor: theme.colors.card }] as any}>
        <View style={styles.appInfoContent}>
          <View style={styles.appInfoLeft}>
            <Text style={[styles.appName, { color: theme.colors.text }]}>
              CashCalc
            </Text>
            <Text style={[styles.appVersion, { color: theme.colors.textSecondary }]}>
              Version 1.0.0
            </Text>
          </View>
          <View style={styles.appInfoRight}>
            <Text style={[styles.buildInfo, { color: theme.colors.textMuted }]}>
              Build 2024.01.15
            </Text>
          </View>
        </View>
      </Card>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  headerContent: {
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.9,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginVertical: 4,
    borderRadius: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
  },
  appInfoCard: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  appInfoContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appInfoLeft: {
    flex: 1,
  },
  appName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 14,
  },
  appInfoRight: {
    alignItems: 'flex-end',
  },
  buildInfo: {
    fontSize: 12,
  },
});
