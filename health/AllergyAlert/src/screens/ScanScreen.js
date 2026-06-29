import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Alert,
  Vibration,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { CameraView, useCameraPermissions } from 'expo-camera';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useAllergyStore } from '../store/allergyStore';

const { width, height } = Dimensions.get('window');

const ScanScreen = ({ navigation }) => {
  const { allergies, addScanResult, checkProductSafety, settings } = useAllergyStore();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const scanAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    checkCameraPermission();
    startScanAnimation();
  }, []);

  const checkCameraPermission = async () => {
    if (!permission) {
      return;
    }
    if (!permission.granted) {
      await requestPermission();
    }
  };

  const startScanAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scanAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const handleBarCodeScanned = async ({ data }) => {
    if (scanned || isProcessing) return;
    
    setScanned(true);
    setIsProcessing(true);
    
    try {
      // Vibrate feedback
      if (settings.vibrationEnabled) {
        Vibration.vibrate(500);
      }

      // Simulate product lookup (in real app, this would call an API)
      const product = await mockProductLookup(data);
      
      // Check for allergens
      const safetyCheck = checkProductSafety(product.ingredients);
      
      // Add to scan history
      addScanResult({
        productName: product.name,
        barcode: data,
        status: safetyCheck.isSafe ? 'safe' : 'unsafe',
        detectedAllergens: safetyCheck.detectedAllergens,
        confidence: 0.95,
        ingredients: product.ingredients,
      });

      // Show result
      showScanResult(product, safetyCheck);
      
    } catch (error) {
      Alert.alert('Error', 'Failed to scan product. Please try again.');
    } finally {
      setIsProcessing(false);
      setTimeout(() => setScanned(false), 3000);
    }
  };

  const mockProductLookup = async (barcode) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock product database
    const products = {
      '1234567890123': {
        name: 'Chocolate Chip Cookies',
        ingredients: ['wheat flour', 'peanuts', 'sugar', 'butter', 'eggs', 'chocolate chips'],
      },
      '2345678901234': {
        name: 'Apple Juice',
        ingredients: ['apple juice concentrate', 'water', 'vitamin C'],
      },
      '3456789012345': {
        name: 'Granola Bar',
        ingredients: ['oats', 'honey', 'almonds', 'dried cranberries', 'sunflower seeds'],
      },
    };
    
    return products[barcode] || {
      name: 'Unknown Product',
      ingredients: ['ingredients not available'],
    };
  };

  const showScanResult = (product, safetyCheck) => {
    const title = safetyCheck.isSafe ? '✅ Safe to Consume' : '⚠️ Allergen Detected';
    const message = safetyCheck.isSafe 
      ? `${product.name} appears to be safe based on your allergies.`
      : `${product.name} contains: ${safetyCheck.detectedAllergens.join(', ')}`;
    
    Alert.alert(
      title,
      message,
      [
        { text: 'Scan Again', onPress: () => setScanned(false) },
        { 
          text: 'View Details', 
          onPress: () => navigation.navigate('ScanResult', { product, safetyCheck }) 
        },
      ]
    );
  };

  if (!permission) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>Requesting camera permission...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>No access to camera</Text>
          <TouchableOpacity 
            style={styles.permissionButton}
            onPress={requestPermission}
          >
            <Text style={styles.permissionButtonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.cameraContainer}>
        <CameraView
          style={styles.camera}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ['qr', 'ean13', 'ean8', 'upc_a', 'upc_e'],
          }}
        >
          <View style={styles.overlay}>
            {/* Top overlay */}
            <View style={styles.topOverlay} />
            
            {/* Scan area */}
            <View style={styles.middleOverlay}>
              <View style={styles.sideOverlay} />
              <View style={styles.scanArea}>
                {/* Corner markers */}
                <View style={[styles.corner, styles.topLeft]} />
                <View style={[styles.corner, styles.topRight]} />
                <View style={[styles.corner, styles.bottomLeft]} />
                <View style={[styles.corner, styles.bottomRight]} />
                
                {/* Scan line animation */}
                <Animated.View
                  style={[
                    styles.scanLine,
                    {
                      transform: [
                        {
                          translateY: scanAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0, 200],
                          }),
                        },
                      ],
                    },
                  ]}
                />
              </View>
              <View style={styles.sideOverlay} />
            </View>
            
            {/* Bottom overlay */}
            <View style={styles.bottomOverlay}>
              <View style={styles.scanInfo}>
                <Text style={styles.scanTitle}>Scan Product Barcode</Text>
                <Text style={styles.scanSubtitle}>
                  Align the barcode within the frame to scan
                </Text>
              </View>
              
              {/* My Allergies Quick View */}
              <View style={styles.allergiesPreview}>
                <Text style={styles.allergiesTitle}>Your Allergies:</Text>
                <View style={styles.allergiesList}>
                  {allergies.slice(0, 3).map((allergy) => (
                    <View key={allergy.id} style={styles.allergyTag}>
                      <Text style={styles.allergyTagText}>
                        {allergy.severity === 'severe' || allergy.severity === 'lifeThreatening' 
                          ? icons.danger 
                          : icons.caution
                        }
                      </Text>
                      <Text style={styles.allergyName}>{allergy.name}</Text>
                    </View>
                  ))}
                  {allergies.length > 3 && (
                    <Text style={styles.moreAllergies}>+{allergies.length - 3} more</Text>
                  )}
                </View>
              </View>
              
              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  style={styles.manualButton}
                  onPress={() => navigation.navigate('ManualSearch')}
                >
                  <Text style={styles.manualIcon}>{icons.search}</Text>
                  <Text style={styles.manualText}>Manual Search</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.historyButton}
                  onPress={() => navigation.navigate('History')}
                >
                  <Text style={styles.historyIcon}>{icons.clock}</Text>
                  <Text style={styles.historyText}>Scan History</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </CameraView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  topOverlay: {
    flex: 1,
  },
  middleOverlay: {
    flexDirection: 'row',
  },
  sideOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  scanArea: {
    width: 250,
    height: 250,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderColor: colors.primary,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 3,
    borderLeftWidth: 3,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 3,
    borderRightWidth: 3,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 3,
    borderRightWidth: 3,
  },
  scanLine: {
    position: 'absolute',
    left: 10,
    right: 10,
    height: 2,
    backgroundColor: colors.primary,
    borderRadius: 1,
  },
  bottomOverlay: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  scanInfo: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  scanTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.sm,
  },
  scanSubtitle: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  allergiesPreview: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  allergiesTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.surface,
    marginBottom: spacing.sm,
  },
  allergiesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  allergyTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  allergyTagText: {
    fontSize: 12,
    marginRight: spacing.xs,
  },
  allergyName: {
    fontSize: fontSize.sm,
    color: colors.surface,
    fontWeight: '500',
  },
  moreAllergies: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
    fontStyle: 'italic',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  manualButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
  },
  manualIcon: {
    fontSize: 18,
    color: colors.surface,
    marginRight: spacing.sm,
  },
  manualText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.surface,
  },
  historyButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
  },
  historyIcon: {
    fontSize: 18,
    color: colors.surface,
    marginRight: spacing.sm,
  },
  historyText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.surface,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  permissionText: {
    fontSize: fontSize.lg,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  permissionButton: {
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  permissionButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.surface,
  },
});

export default ScanScreen;
