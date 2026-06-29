import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
  Animated,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width, height } = Dimensions.get('window');

interface BarcodeScannerProps {
  onBarcodeScanned: (barcode: string) => void;
  onClose: () => void;
  visible: boolean;
}

export const BarcodeScanner: React.FC<BarcodeScannerProps> = ({
  onBarcodeScanned,
  onClose,
  visible,
}) => {
  const theme = useTheme();
  const [isScanning, setIsScanning] = useState(false);
  const [scannedBarcode, setScannedBarcode] = useState<string>('');
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      startScanningAnimation();
    } else {
      stopScanningAnimation();
    }
  }, [visible]);

  const startScanningAnimation = () => {
    setIsScanning(true);
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const stopScanningAnimation = () => {
    setIsScanning(false);
    animatedValue.stopAnimation();
  };

  const handleBarcodeDetected = (barcode: string) => {
    setScannedBarcode(barcode);
    stopScanningAnimation();
    
    // Vibrate and beep feedback (mock implementation)
    console.log('Barcode scanned:', barcode);
    
    // Pass the scanned barcode to parent
    onBarcodeScanned(barcode);
  };

  const simulateBarcodeScan = () => {
    // Simulate barcode scanning with random barcodes for demo
    const mockBarcodes = [
      '8901234567890',
      '8902345678901',
      '8903456789012',
      '8904567890123',
      '8905678901234',
      '8906789012345',
    ];
    
    const randomBarcode = mockBarcodes[Math.floor(Math.random() * mockBarcodes.length)];
    handleBarcodeDetected(randomBarcode);
  };

  const handleManualInput = () => {
    Alert.prompt(
      'Manual Barcode Entry',
      'Enter barcode number manually:',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Scan', 
          onPress: (barcode?: string) => {
            if (barcode) {
              handleBarcodeDetected(barcode);
            }
          }
        },
      ],
      'plain-text'
    );
  };

  if (!visible) return null;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.card }]}>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Icon name="close" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          Barcode Scanner
        </Text>
        <View style={styles.placeholder} />
      </View>

      {/* Scanner View */}
      <View style={styles.scannerContainer}>
        <View style={styles.scannerFrame}>
          {/* Corner markers */}
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />

          {/* Scanning line animation */}
          <Animated.View
            style={[
              styles.scanningLine,
              {
                transform: [
                  {
                    translateY: animatedValue.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 200],
                    }),
                  },
                ],
              },
            ]}
          />

          {/* Camera placeholder */}
          <View style={styles.cameraPlaceholder}>
            <Icon name="camera-alt" size={80} color={theme.colors.textSecondary} />
            <Text style={[styles.placeholderText, { color: theme.colors.textSecondary }]}>
              Camera View
            </Text>
          </View>
        </View>

        {/* Instructions */}
        <View style={styles.instructions}>
          <Text style={[styles.instructionText, { color: theme.colors.text }]}>
            Position barcode within the frame
          </Text>
          <Text style={[styles.instructionSubtext, { color: theme.colors.textSecondary }]}>
            Ensure good lighting and steady hands
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
          onPress={simulateBarcodeScan}
        >
          <Icon name="qr-code-scanner" size={24} color="#000" />
          <Text style={[styles.actionButtonText, { color: '#000' }]}>
            Simulate Scan
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.colors.card }]}
          onPress={handleManualInput}
        >
          <Icon name="keyboard" size={24} color={theme.colors.text} />
          <Text style={[styles.actionButtonText, { color: theme.colors.text }]}>
            Manual Entry
          </Text>
        </TouchableOpacity>
      </View>

      {/* Recent Scans */}
      {scannedBarcode && (
        <View style={[styles.recentScan, { backgroundColor: theme.colors.card }]}>
          <Text style={[styles.recentScanTitle, { color: theme.colors.textSecondary }]}>
            Last Scanned:
          </Text>
          <Text style={[styles.recentScanBarcode, { color: theme.colors.primary }]}>
            {scannedBarcode}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 60,
  },
  closeButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  placeholder: {
    width: 40,
  },
  scannerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  scannerFrame: {
    width: width * 0.8,
    height: 200,
    borderWidth: 2,
    borderColor: '#FACC15',
    borderRadius: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  corner: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderColor: '#FACC15',
  },
  topLeft: {
    top: -2,
    left: -2,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },
  topRight: {
    top: -2,
    right: -2,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },
  bottomLeft: {
    bottom: -2,
    left: -2,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },
  bottomRight: {
    bottom: -2,
    right: -2,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  scanningLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#FACC15',
    shadowColor: '#FACC15',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 4,
  },
  cameraPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 14,
    marginTop: 8,
  },
  instructions: {
    marginTop: 24,
    alignItems: 'center',
  },
  instructionText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  instructionSubtext: {
    fontSize: 14,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 32,
    paddingVertical: 24,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  recentScan: {
    marginHorizontal: 32,
    marginBottom: 32,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  recentScanTitle: {
    fontSize: 12,
    marginBottom: 4,
  },
  recentScanBarcode: {
    fontSize: 16,
    fontWeight: '600',
  },
});
