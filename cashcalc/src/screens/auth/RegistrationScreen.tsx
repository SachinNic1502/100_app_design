import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Input, Card } from '../../components';

type AuthStackParamList = {
  Login: undefined;
  Main: undefined;
};

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

interface BusinessType {
  id: string;
  name: string;
  icon: string;
}

const businessTypes: BusinessType[] = [
  { id: 'retail', name: 'Retail Shop', icon: '🏪' },
  { id: 'wholesale', name: 'Wholesale', icon: '📦' },
  { id: 'restaurant', name: 'Restaurant', icon: '🍽️' },
  { id: 'service', name: 'Service', icon: '💼' },
  { id: 'manufacturing', name: 'Manufacturing', icon: '🏭' },
  { id: 'other', name: 'Other', icon: '📋' },
];

export const RegistrationScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp>();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Business Info
    businessName: '',
    businessType: '',
    ownerName: '',
    phone: '',
    email: '',
    
    // Step 2: Address
    address: '',
    city: '',
    state: '',
    pincode: '',
    
    // Step 3: Account
    password: '',
    confirmPassword: '',
  });
  
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      handleRegistration();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRegistration = async () => {
    // Validation
    if (!formData.businessName || !formData.businessType || !formData.ownerName || !formData.phone) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success', 'Registration successful! Please login to continue.', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Login'),
        },
      ]);
    }, 2000);
  };

  const renderStepIndicator = () => {
    return (
      <View style={styles.stepIndicator}>
        {[1, 2, 3].map((step) => (
          <View key={step} style={styles.stepItem}>
            <View
              style={[
                styles.stepCircle,
                {
                  backgroundColor: step <= currentStep ? theme.colors.primary : theme.colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.stepNumber,
                  {
                    color: step <= currentStep ? '#000' : theme.colors.textMuted,
                  },
                ]}
              >
                {step}
              </Text>
            </View>
            {step < 3 && (
              <View
                style={[
                  styles.stepLine,
                  {
                    backgroundColor: step < currentStep ? theme.colors.primary : theme.colors.border,
                  },
                ]}
              />
            )}
          </View>
        ))}
      </View>
    );
  };

  const renderBusinessTypeSelection = () => {
    return (
      <View style={styles.businessTypesContainer}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Select Business Type
        </Text>
        <View style={styles.businessTypesGrid}>
          {businessTypes.map((type) => (
            <Card
              key={type.id}
              onPress={() => setFormData({ ...formData, businessType: type.id })}
              padding={16}
              margin={4}
              radius={12}
              style={{
                ...styles.businessTypeCard,
                borderColor:
                  formData.businessType === type.id ? theme.colors.primary : theme.colors.border,
                borderWidth: 2,
              }}
            >
              <Text style={styles.businessIcon}>{type.icon}</Text>
              <Text
                style={[
                  styles.businessTypeName,
                  { color: theme.colors.text },
                ]}
              >
                {type.name}
              </Text>
            </Card>
          ))}
        </View>
      </View>
    );
  };

  const renderStep1 = () => (
    <View>
      <Input
        label="Business Name *"
        placeholder="Enter your business name"
        value={formData.businessName}
        onChangeText={(text) => setFormData({ ...formData, businessName: text })}
      />

      {renderBusinessTypeSelection()}

      <Input
        label="Owner Name *"
        placeholder="Enter owner name"
        value={formData.ownerName}
        onChangeText={(text) => setFormData({ ...formData, ownerName: text })}
      />

      <Input
        label="Phone Number *"
        placeholder="Enter phone number"
        value={formData.phone}
        onChangeText={(text) => setFormData({ ...formData, phone: text })}
        keyboardType="phone-pad"
        maxLength={10}
      />

      <Input
        label="Email"
        placeholder="Enter email (optional)"
        value={formData.email}
        onChangeText={(text) => setFormData({ ...formData, email: text })}
        keyboardType="email-address"
        autoCapitalize="none"
      />
    </View>
  );

  const renderStep2 = () => (
    <View>
      <Input
        label="Business Address"
        placeholder="Enter business address"
        value={formData.address}
        onChangeText={(text) => setFormData({ ...formData, address: text })}
        multiline
        numberOfLines={3}
      />

      <Input
        label="City"
        placeholder="Enter city"
        value={formData.city}
        onChangeText={(text) => setFormData({ ...formData, city: text })}
      />

      <Input
        label="State"
        placeholder="Enter state"
        value={formData.state}
        onChangeText={(text) => setFormData({ ...formData, state: text })}
      />

      <Input
        label="PIN Code"
        placeholder="Enter PIN code"
        value={formData.pincode}
        onChangeText={(text) => setFormData({ ...formData, pincode: text })}
        keyboardType="number-pad"
        maxLength={6}
      />
    </View>
  );

  const renderStep3 = () => (
    <View>
      <Input
        label="Password *"
        placeholder="Enter password"
        value={formData.password}
        onChangeText={(text) => setFormData({ ...formData, password: text })}
        secureTextEntry
      />

      <Input
        label="Confirm Password *"
        placeholder="Confirm password"
        value={formData.confirmPassword}
        onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
        secureTextEntry
      />
    </View>
  );

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return 'Business Information';
      case 2:
        return 'Business Address';
      case 3:
        return 'Account Setup';
      default:
        return '';
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: theme.colors.background }]}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={theme.colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <Text style={[styles.title, { color: theme.colors.background }]}>
            Create Account
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.background }]}>
            {getStepTitle()}
          </Text>
        </LinearGradient>

        <View style={styles.content}>
          {renderStepIndicator()}

          <Card style={styles.formCard}>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
          </Card>

          <View style={styles.buttonContainer}>
            {currentStep > 1 && (
              <Button
                title="Previous"
                onPress={handlePrevious}
                variant="outline"
                style={{ marginBottom: 12 }}
              />
            )}
            
            <Button
              title={currentStep === 3 ? 'Create Account' : 'Next'}
              onPress={handleNext}
              loading={loading}
              fullWidth
            />
          </View>

          <View style={styles.loginContainer}>
            <Text style={[styles.loginText, { color: theme.colors.textSecondary }]}>
              Already have an account?{' '}
            </Text>
            <Button
              title="Sign In"
              onPress={() => navigation.navigate('Login')}
              variant="ghost"
              size="sm"
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerGradient: {
    paddingTop: 80,
    paddingBottom: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.9,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  stepLine: {
    width: 40,
    height: 2,
    marginHorizontal: 8,
  },
  formCard: {
    marginBottom: 20,
  },
  businessTypesContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  businessTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  businessTypeCard: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 8,
  },
  businessIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  businessTypeName: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  loginText: {
    fontSize: 14,
  },
});
