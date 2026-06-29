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
  Registration: undefined;
  Main: undefined;
};

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

export const LoginScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp>();
  
  const [formData, setFormData] = useState({
    phone: '',
    otp: '',
    email: '',
    password: '',
  });
  
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePhoneLogin = async () => {
    if (!formData.phone || formData.phone.length < 10) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setShowOtpInput(true);
      Alert.alert('Success', 'OTP sent to your phone');
    }, 1500);
  };

  const handleEmailLogin = async () => {
    if (!formData.email || !formData.password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Main' as any);
    }, 1500);
  };

  const handleOtpVerification = async () => {
    if (!formData.otp || formData.otp.length < 6) {
      Alert.alert('Error', 'Please enter a valid OTP');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Main' as any);
    }, 1500);
  };

  const handleSocialLogin = (platform: string) => {
    Alert.alert('Info', `${platform} login coming soon!`);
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
            Welcome Back
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.background }]}>
            Sign in to manage your business
          </Text>
        </LinearGradient>

        <View style={styles.content}>
          <Card style={styles.formCard}>
            {/* Login Method Toggle */}
            <View style={styles.toggleContainer}>
              <Button
                title="Phone Login"
                onPress={() => setLoginMethod('phone')}
                variant={loginMethod === 'phone' ? 'primary' : 'outline'}
                size="sm"
                style={{ flex: 1 }}
              />
              <Button
                title="Email Login"
                onPress={() => setLoginMethod('email')}
                variant={loginMethod === 'email' ? 'primary' : 'outline'}
                size="sm"
                style={{ flex: 1, marginLeft: 8 }}
              />
            </View>

            {loginMethod === 'phone' ? (
              <>
                <Input
                  label="Phone Number"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChangeText={(text) => setFormData({ ...formData, phone: text })}
                  keyboardType="phone-pad"
                  maxLength={10}
                />

                {!showOtpInput ? (
                  <Button
                    title="Send OTP"
                    onPress={handlePhoneLogin}
                    loading={loading}
                    fullWidth
                  />
                ) : (
                  <>
                    <Input
                      label="Enter OTP"
                      placeholder="Enter 6-digit OTP"
                      value={formData.otp}
                      onChangeText={(text) => setFormData({ ...formData, otp: text })}
                      keyboardType="number-pad"
                      maxLength={6}
                    />

                    <Button
                      title="Verify OTP"
                      onPress={handleOtpVerification}
                      loading={loading}
                      fullWidth
                    />

                    <Button
                      title="Resend OTP"
                      onPress={handlePhoneLogin}
                      variant="ghost"
                      fullWidth
                      style={{ marginTop: 8 }}
                    />
                  </>
                )}
              </>
            ) : (
              <>
                <Input
                  label="Email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChangeText={(text) => setFormData({ ...formData, email: text })}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Input
                  label="Password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChangeText={(text) => setFormData({ ...formData, password: text })}
                  secureTextEntry
                />

                <Button
                  title="Sign In"
                  onPress={handleEmailLogin}
                  loading={loading}
                  fullWidth
                />
              </>
            )}
          </Card>

          {/* Social Login */}
          <Card style={styles.socialCard}>
            <Text style={[styles.socialText, { color: theme.colors.textSecondary }]}>
              Or continue with
            </Text>
            <View style={styles.socialButtons}>
              <Button
                title="Google"
                onPress={() => handleSocialLogin('Google')}
                variant="outline"
                size="sm"
                style={{ flex: 1 }}
              />
              <Button
                title="WhatsApp"
                onPress={() => handleSocialLogin('WhatsApp')}
                variant="outline"
                size="sm"
                style={{ flex: 1, marginLeft: 8 }}
              />
            </View>
          </Card>

          {/* Register Link */}
          <View style={styles.registerContainer}>
            <Text style={[styles.registerText, { color: theme.colors.textSecondary }]}>
              Don't have an account?{' '}
            </Text>
            <Button
              title="Sign Up"
              onPress={() => navigation.navigate('Registration')}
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
  formCard: {
    marginBottom: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  socialCard: {
    marginBottom: 20,
    alignItems: 'center',
  },
  socialText: {
    fontSize: 14,
    marginBottom: 16,
  },
  socialButtons: {
    flexDirection: 'row',
    width: '100%',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  registerText: {
    fontSize: 14,
  },
});
