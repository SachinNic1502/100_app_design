import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Camera } from 'expo-camera';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { icons } from '../constants/icons';
import responsive, { spacing, fontSize, dimensions, layout } from '../constants/responsive';
import TextIcon from '../components/TextIcon';

const ScannerScreen = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCamera, setShowCamera] = useState(false);
  const [manualMode, setManualMode] = useState(false);

  const mockFoodDatabase = [
    { id: 1, name: 'Apple', calories: 95, protein: 0.5, carbs: 25, fats: 0.3, barcode: '1234567890123' },
    { id: 2, name: 'Banana', calories: 105, protein: 1.3, carbs: 27, fats: 0.4, barcode: '2345678901234' },
    { id: 3, name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fats: 3.6, barcode: '3456789012345' },
    { id: 4, name: 'Brown Rice', calories: 216, protein: 5, carbs: 45, fats: 1.8, barcode: '4567890123456' },
    { id: 5, name: 'Greek Yogurt', calories: 100, protein: 17, carbs: 6, fats: 0.7, barcode: '5678901234567' },
  ];

  React.useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    setShowCamera(false);
    
    // Simulate finding the food
    const food = mockFoodDatabase.find(item => item.barcode === data);
    if (food) {
      Alert.alert(
        'Food Found!',
        `${food.name}\nCalories: ${food.calories}\nProtein: ${food.protein}g\nCarbs: ${food.carbs}g\nFats: ${food.fats}g`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Add to Meal', onPress: () => navigation.goBack() },
        ]
      );
    } else {
      Alert.alert('Not Found', 'This barcode is not in our database. Try manual search.');
    }
  };

  const handleScan = () => {
    if (hasPermission === null) {
      Alert.alert('Permission Required', 'Camera permission is required to scan barcodes.');
      return;
    }
    if (hasPermission === false) {
      Alert.alert('Permission Denied', 'No access to camera. Please enable camera permissions.');
      return;
    }
    setShowCamera(true);
    setScanned(false);
  };

  const handleManualSearch = () => {
    if (!searchQuery.trim()) {
      Alert.alert('Error', 'Please enter a food name or barcode');
      return;
    }

    const results = mockFoodDatabase.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.barcode.includes(searchQuery)
    );
    
    if (results.length > 0) {
      Alert.alert('Results Found', `Found ${results.length} items: ${results.map(r => r.name).join(', ')}`);
    } else {
      Alert.alert('No Results', 'No food items found. Try a different search term.');
    }
  };

  const renderCamera = () => {
    if (!showCamera) return null;

    return (
      <View style={styles.cameraContainer}>
        <Camera
          onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.cameraOverlay}>
          <TouchableOpacity 
            style={styles.closeCameraButton}
            onPress={() => setShowCamera(false)}
          >
            <TextIcon name={icons.close} size={responsive.iconSize.md} color={colors.white} />
          </TouchableOpacity>
          <View style={styles.scanFrame}>
            <View style={styles.scanCorner} />
            <View style={[styles.scanCorner, styles.scanCornerTopRight]} />
            <View style={[styles.scanCorner, styles.scanCornerBottomLeft]} />
            <View style={[styles.scanCorner, styles.scanCornerBottomRight]} />
          </View>
          <Text style={styles.scanInstruction}>Align barcode within frame</Text>
        </View>
      </View>
    );
  };

  const searchResults = mockFoodDatabase.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderFoodItem = (food) => (
    <TouchableOpacity key={food.name} style={styles.foodItem}>
      <View style={styles.foodInfo}>
        <Text style={styles.foodName}>{food.name}</Text>
        <View style={styles.nutritionRow}>
          <Text style={styles.nutritionText}>{food.calories} cal</Text>
          <Text style={styles.nutritionText}>P: {food.protein}g</Text>
          <Text style={styles.nutritionText}>C: {food.carbs}g</Text>
          <Text style={styles.nutritionText}>F: {food.fat}g</Text>
        </View>
      </View>
      <TextIcon name={icons.addCircle} size={responsive.iconSize.lg} color={colors.primary} />
    </TouchableOpacity>
  );

  if (showCamera) {
    return (
      <View style={styles.cameraContainer}>
        <Camera
          onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.cameraOverlay}>
          <View style={styles.cameraHeader}>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowCamera(false)}
            >
              <TextIcon name={icons.close} size={responsive.iconSize.lg} color={colors.white} />
            </TouchableOpacity>
            <Text style={styles.cameraTitle}>Scan Barcode</Text>
            <View style={styles.placeholder} />
          </View>
          
          <View style={styles.scanFrame}>
            <View style={styles.scanCorner} />
            <View style={[styles.scanCorner, { right: 0, left: undefined }]} />
            <View style={[styles.scanCorner, { bottom: 0, top: undefined }]} />
            <View style={[styles.scanCorner, { right: 0, left: undefined, bottom: 0, top: undefined }]} />
          </View>
          
          <Text style={styles.scanInstruction}>
            Align barcode within frame to scan
          </Text>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Food Scanner</Text>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <TextIcon name={icons.search} size={responsive.iconSize.md} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search food database..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.textSecondary}
          />
        </View>
      </View>

      <TouchableOpacity 
        style={styles.scanButton}
        onPress={() => setShowCamera(true)}
      >
        <TextIcon name={icons.scanner} size={responsive.iconSize.lg} color={colors.white} />
        <Text style={styles.scanButtonText}>Scan Barcode</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Search Results</Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          {searchResults.length > 0 ? (
            searchResults.map(renderFoodItem)
          ) : (
            <View style={styles.noResults}>
              <TextIcon name={icons.searchOff} size={responsive.iconSize.xxl} color={colors.textSecondary} />
              <Text style={styles.noResultsText}>
                {searchQuery ? 'No foods found' : 'Type to search foods'}
              </Text>
            </View>
          )}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickActionButton}>
            <TextIcon name={icons.restaurant} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.quickActionText}>Recent Foods</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <TextIcon name={icons.favorite} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.quickActionText}>Favorites</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <TextIcon name={icons.addBox} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.quickActionText}>Custom Food</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  searchSection: {
    padding: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: typography.body,
    color: colors.textPrimary,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  scanButtonText: {
    color: colors.white,
    fontSize: typography.body,
    fontWeight: '500',
    marginLeft: 8,
  },
  section: {
    flex: 1,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: typography.titles,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  foodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: typography.body,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  nutritionRow: {
    flexDirection: 'row',
  },
  nutritionText: {
    fontSize: typography.caption,
    color: colors.textSecondary,
    marginRight: 16,
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  noResultsText: {
    fontSize: typography.body,
    color: colors.textSecondary,
    marginTop: 8,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 4,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  quickActionText: {
    fontSize: typography.caption,
    color: colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  cameraContainer: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'space-between',
  },
  cameraHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 50,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraTitle: {
    fontSize: typography.titles,
    fontWeight: '500',
    color: colors.white,
  },
  placeholder: {
    width: 40,
  },
  scanFrame: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 60,
  },
  scanCorner: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 20,
    height: 20,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderColor: colors.white,
  },
  scanInstruction: {
    textAlign: 'center',
    color: colors.white,
    fontSize: typography.body,
    marginBottom: 50,
    paddingHorizontal: 40,
  },
});

export default ScannerScreen;
