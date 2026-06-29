import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../../constants/colors';
import { typography } from '../../constants/typography';
import { icons } from '../../constants/icons';
import responsive, { spacing, fontSize, dimensions, layout, device } from '../../constants/responsive';
import StorageService from '../../services/StorageService';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Get stored users from local storage
      const users = await StorageService.getData('users') || [];
      
      // Find user by email
      const user = users.find(u => u.email === email.toLowerCase());
      
      if (!user) {
        Alert.alert('Login Failed', 'No account found with this email address');
        return;
      }
      
      // Check password (in real app, would use proper hashing)
      if (user.password !== password) {
        Alert.alert('Login Failed', 'Incorrect password');
        return;
      }
      
      // Store current user session
      await StorageService.storeData('currentUser', {
        id: user.id,
        name: user.name,
        email: user.email,
        isLoggedIn: true,
        loginTime: new Date().toISOString(),
      });
      
      // Update last login
      user.lastLogin = new Date().toISOString();
      await StorageService.storeData('users', users);
      
      Alert.alert('Success', 'Welcome back to NutriKeep!');
      
      // Trigger navigation by updating the auth state
      // The AppNavigator will automatically detect the change and navigate
      
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'An error occurred during login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Reset Password',
      'Enter your email address and we\'ll send you instructions to reset your password.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'OK', onPress: () => console.log('Reset password for:', email) },
      ]
    );
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      // Mock Google login - in real app would use Google Sign-In SDK
      const mockGoogleUser = {
        id: 'google_' + Date.now(),
        name: 'Google User',
        email: email || 'user@gmail.com',
        provider: 'google',
      };
      
      // Store user if not exists
      const users = await StorageService.getData('users') || [];
      const existingUser = users.find(u => u.email === mockGoogleUser.email);
      
      if (!existingUser) {
        users.push({
          ...mockGoogleUser,
          password: '', // No password for social login
          createdAt: new Date().toISOString(),
        });
        await StorageService.storeData('users', users);
      }
      
      // Store session
      await StorageService.storeData('currentUser', {
        id: mockGoogleUser.id,
        name: mockGoogleUser.name,
        email: mockGoogleUser.email,
        isLoggedIn: true,
        loginTime: new Date().toISOString(),
      });
      
      Alert.alert('Success', 'Logged in with Google!');
      
    } catch (error) {
      console.error('Google login error:', error);
      Alert.alert('Error', 'Google login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header with Logo */}
          <LinearGradient
            colors={[colors.primary, colors.primaryDark]}
            style={styles.header}
          >
            <View style={styles.logoContainer}>
              <View style={styles.logo}>
                <Icon name="restaurant" size={48} color={colors.white} />
              </View>
              <Text style={styles.appName}>NutriKeep</Text>
              <Text style={styles.tagline}>Your Personal Nutrition Companion</Text>
            </View>
          </LinearGradient>

          {/* Login Form */}
          <View style={styles.formContainer}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to track your nutrition</Text>

            <View style={styles.inputContainer}>
              <View style={[styles.inputWrapper, errors.email && styles.inputError]}>
                <Icon name={icons.email} size={20} color={colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Email address"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholderTextColor={colors.textSecondary}
                  editable={!isLoading}
                />
              </View>
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

              <View style={[styles.inputWrapper, errors.password && styles.inputError]}>
                <Icon name={icons.lock} size={20} color={colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  placeholderTextColor={colors.textSecondary}
                  editable={!isLoading}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} disabled={isLoading}>
                  <Icon 
                    name={showPassword ? icons.visibility : icons.visibilityOff} 
                    size={20} 
                    color={colors.textSecondary} 
                  />
                </TouchableOpacity>
              </View>
              {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
            </View>

            <TouchableOpacity style={styles.forgotPassword} onPress={handleForgotPassword} disabled={isLoading}>
              <Text style={styles.forgotPasswordText}>Forgot password?</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.loginButton, isLoading && styles.disabledButton]}
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color={colors.white} />
              ) : (
                <Text style={styles.loginButtonText}>Sign In</Text>
              )}
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity style={styles.socialButton} onPress={handleGoogleLogin} disabled={isLoading}>
              <Icon name={icons.google} size={20} color={colors.error} />
              <Text style={styles.socialButtonText}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialButton} disabled={isLoading}>
              <Icon name={icons.apple} size={20} color={colors.textPrimary} />
              <Text style={styles.socialButtonText}>Continue with Apple</Text>
            </TouchableOpacity>
          </View>

          {/* Sign Up Link */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')} disabled={isLoading}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingVertical: responsive.verticalScale(60),
    paddingHorizontal: responsive.padding.container,
    borderBottomLeftRadius: responsive.dimensions.largeBorderRadius,
    borderBottomRightRadius: responsive.dimensions.largeBorderRadius,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: responsive.moderateScale(80),
    height: responsive.moderateScale(80),
    borderRadius: responsive.moderateScale(40),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: responsive.spacing.md,
  },
  appName: {
    fontSize: responsive.fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: responsive.spacing.sm,
  },
  tagline: {
    fontSize: responsive.fontSize.sm,
    color: colors.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  formContainer: {
    paddingHorizontal: responsive.padding.container,
    paddingVertical: responsive.padding.xlarge,
    paddingTop: responsive.padding.container,
  },
  title: {
    fontSize: responsive.fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: responsive.spacing.sm,
  },
  subtitle: {
    fontSize: responsive.fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: responsive.spacing.xlarge,
  },
  inputContainer: {
    marginBottom: responsive.spacing.lg,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: responsive.padding.md,
    paddingVertical: responsive.padding.md,
    borderRadius: responsive.dimensions.borderRadius,
    marginBottom: responsive.spacing.md,
    ...layout.shadow,
  },
  inputError: {
    borderColor: colors.error,
    borderWidth: 1,
  },
  errorText: {
    fontSize: responsive.fontSize.sm,
    color: colors.error,
    marginTop: responsive.spacing.xs,
    marginLeft: responsive.padding.md,
  },
  input: {
    flex: 1,
    marginLeft: responsive.spacing.sm,
    fontSize: responsive.fontSize.base,
    color: colors.textPrimary,
  },
  forgotPassword: {
    alignItems: 'flex-end',
    marginBottom: responsive.spacing.lg,
  },
  forgotPasswordText: {
    fontSize: responsive.fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  loginButton: {
    backgroundColor: colors.primary,
    paddingVertical: responsive.padding.md,
    borderRadius: responsive.dimensions.borderRadius,
    alignItems: 'center',
    marginBottom: responsive.spacing.lg,
    ...layout.shadowLarge,
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    fontSize: responsive.fontSize.base,
    fontWeight: '500',
    color: colors.white,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsive.spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    paddingHorizontal: responsive.padding.md,
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    paddingVertical: responsive.padding.md,
    borderRadius: responsive.dimensions.borderRadius,
    marginBottom: responsive.spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  socialButtonText: {
    fontSize: responsive.fontSize.base,
    color: colors.textPrimary,
    marginLeft: responsive.spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: responsive.padding.xlarge,
  },
  footerText: {
    fontSize: responsive.fontSize.base,
    color: colors.textSecondary,
  },
  signUpText: {
    fontSize: responsive.fontSize.base,
    color: colors.primary,
    fontWeight: '500',
  },
});

// ... (rest of the code remains the same)
