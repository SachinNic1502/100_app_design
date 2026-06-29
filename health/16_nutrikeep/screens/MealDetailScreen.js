import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { icons } from '../constants/icons';
import responsive, { spacing, fontSize, dimensions, layout } from '../constants/responsive';
import TextIcon from '../components/TextIcon';
import MealService from '../services/MealService';
import StorageService from '../services/StorageService';

const MealDetailScreen = ({ route, navigation }) => {
  const { mealId, date, mealType } = route.params || {};
  const [meal, setMeal] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
    notes: '',
  });

  useEffect(() => {
    loadMeal();
  }, [mealId]);

  const loadMeal = async () => {
    try {
      if (mealId) {
        const mealData = await MealService.getMealById(mealId);
        if (mealData) {
          setMeal(mealData);
          setFormData({
            name: mealData.name || '',
            calories: mealData.calories?.toString() || '',
            protein: mealData.protein?.toString() || '',
            carbs: mealData.carbs?.toString() || '',
            fats: mealData.fats?.toString() || '',
            notes: mealData.notes || '',
          });
        }
      }
    } catch (error) {
      console.error('Error loading meal:', error);
      Alert.alert('Error', 'Failed to load meal details');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter a meal name');
      return;
    }

    setSaving(true);
    try {
      const mealData = {
        name: formData.name.trim(),
        calories: parseFloat(formData.calories) || 0,
        protein: parseFloat(formData.protein) || 0,
        carbs: parseFloat(formData.carbs) || 0,
        fats: parseFloat(formData.fats) || 0,
        notes: formData.notes.trim(),
        date: date || new Date().toISOString().split('T')[0],
        mealType: mealType || 'Breakfast',
      };

      if (mealId) {
        await MealService.updateMeal(mealId, mealData);
        Alert.alert('Success', 'Meal updated successfully');
      } else {
        await MealService.addMeal(mealData);
        Alert.alert('Success', 'Meal added successfully');
      }
      
      navigation.goBack();
    } catch (error) {
      console.error('Error saving meal:', error);
      Alert.alert('Error', 'Failed to save meal');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Meal',
      'Are you sure you want to delete this meal?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await MealService.deleteMeal(mealId);
              Alert.alert('Success', 'Meal deleted successfully');
              navigation.goBack();
            } catch (error) {
              console.error('Error deleting meal:', error);
              Alert.alert('Error', 'Failed to delete meal');
            }
          },
        },
      ]
    );
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Loading meal details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={styles.header}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <TextIcon name={icons.arrowBack} size={responsive.iconSize.md} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {mealId ? 'Edit Meal' : 'Add Meal'}
          </Text>
          <TouchableOpacity onPress={handleSave} disabled={saving}>
            {saving ? (
              <ActivityIndicator size="small" color={colors.white} />
            ) : (
              <TextIcon name={icons.check} size={responsive.iconSize.md} color={colors.white} />
            )}
          </TouchableOpacity>
        </LinearGradient>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Meal Info Card */}
          <View style={styles.infoCard}>
            <View style={styles.infoHeader}>
              <TextIcon name={icons.restaurant} size={responsive.iconSize.lg} color={colors.primary} />
              <Text style={styles.infoTitle}>Meal Information</Text>
            </View>
            
            <View style={styles.formSection}>
              <Text style={styles.label}>Meal Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(value) => updateFormData('name', value)}
                placeholder="Enter meal name"
                placeholderTextColor={colors.textSecondary}
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.label}>Notes</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.notes}
                onChangeText={(value) => updateFormData('notes', value)}
                placeholder="Add any notes about this meal..."
                placeholderTextColor={colors.textSecondary}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Nutrition Card */}
          <View style={styles.nutritionCard}>
            <View style={styles.infoHeader}>
              <TextIcon name={icons.localFireDepartment} size={responsive.iconSize.lg} color={colors.primary} />
              <Text style={styles.infoTitle}>Nutrition Information</Text>
            </View>

            <View style={styles.nutritionGrid}>
              <View style={styles.nutritionInput}>
                <Text style={styles.label}>Calories</Text>
                <TextInput
                  style={styles.input}
                  value={formData.calories}
                  onChangeText={(value) => updateFormData('calories', value)}
                  placeholder="0"
                  keyboardType="numeric"
                  placeholderTextColor={colors.textSecondary}
                />
              </View>

              <View style={styles.nutritionInput}>
                <Text style={styles.label}>Protein (g)</Text>
                <TextInput
                  style={styles.input}
                  value={formData.protein}
                  onChangeText={(value) => updateFormData('protein', value)}
                  placeholder="0"
                  keyboardType="numeric"
                  placeholderTextColor={colors.textSecondary}
                />
              </View>

              <View style={styles.nutritionInput}>
                <Text style={styles.label}>Carbs (g)</Text>
                <TextInput
                  style={styles.input}
                  value={formData.carbs}
                  onChangeText={(value) => updateFormData('carbs', value)}
                  placeholder="0"
                  keyboardType="numeric"
                  placeholderTextColor={colors.textSecondary}
                />
              </View>

              <View style={styles.nutritionInput}>
                <Text style={styles.label}>Fats (g)</Text>
                <TextInput
                  style={styles.input}
                  value={formData.fats}
                  onChangeText={(value) => updateFormData('fats', value)}
                  placeholder="0"
                  keyboardType="numeric"
                  placeholderTextColor={colors.textSecondary}
                />
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          {mealId && (
            <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
              <TextIcon name={icons.delete} size={responsive.iconSize.md} color={colors.white} />
              <Text style={styles.deleteButtonText}>Delete Meal</Text>
            </TouchableOpacity>
          )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: responsive.spacing.md,
    fontSize: responsive.fontSize.base,
    color: colors.textSecondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsive.padding.container,
    paddingVertical: responsive.padding.xlarge,
    borderBottomLeftRadius: responsive.dimensions.xxlBorderRadius,
    borderBottomRightRadius: responsive.dimensions.xxlBorderRadius,
  },
  headerTitle: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: colors.white,
  },
  content: {
    flex: 1,
    padding: responsive.padding.container,
    marginTop: responsive.spacing.md,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: responsive.dimensions.borderRadius,
    padding: responsive.padding.large,
    marginBottom: responsive.spacing.lg,
    ...layout.shadow,
  },
  nutritionCard: {
    backgroundColor: colors.surface,
    borderRadius: responsive.dimensions.borderRadius,
    padding: responsive.padding.large,
    marginBottom: responsive.spacing.lg,
    ...layout.shadow,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsive.spacing.lg,
    paddingBottom: responsive.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoTitle: {
    fontSize: responsive.fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginLeft: responsive.spacing.sm,
  },
  formSection: {
    marginBottom: responsive.spacing.lg,
  },
  label: {
    fontSize: responsive.fontSize.base,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: responsive.spacing.sm,
  },
  input: {
    backgroundColor: colors.background,
    paddingHorizontal: responsive.padding.md,
    paddingVertical: responsive.padding.md,
    borderRadius: responsive.dimensions.borderRadius,
    fontSize: responsive.fontSize.base,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  textArea: {
    height: responsive.verticalScale(100),
    textAlignVertical: 'top',
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  nutritionInput: {
    width: '48%',
    marginBottom: responsive.spacing.md,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.error,
    paddingVertical: responsive.padding.xlarge,
    borderRadius: responsive.dimensions.borderRadius,
    marginTop: responsive.spacing.md,
    ...layout.shadow,
  },
  deleteButtonText: {
    color: colors.white,
    fontSize: responsive.fontSize.base,
    fontWeight: '500',
    marginLeft: responsive.spacing.sm,
  },
});

export default MealDetailScreen;
