import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useSleepStore } from '../store/sleepStore';
import TextIcon from '../components/TextIcon';

const SoundsScreen = () => {
  const { soundEnabled, currentSound, volume, toggleSound, setVolume } = useSleepStore();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Animation values
  const headerAnim = useRef(new Animated.Value(0)).current;
  const soundsAnim = useRef(new Animated.Value(0)).current;
  const playerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Header animation
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Sounds animation with delay
    Animated.timing(soundsAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();

    // Player animation with delay
    Animated.timing(playerAnim, {
      toValue: 1,
      duration: 800,
      delay: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const sleepSounds = [
    {
      id: 1,
      name: 'Rain Sounds',
      category: 'nature',
      icon: icons.rain,
      duration: '∞',
      description: 'Gentle rainfall for deep relaxation',
      color: colors.info,
    },
    {
      id: 2,
      name: 'Ocean Waves',
      category: 'nature',
      icon: icons.ocean,
      duration: '∞',
      description: 'Calming ocean waves and seagulls',
      color: colors.info,
    },
    {
      id: 3,
      name: 'Forest Ambience',
      category: 'nature',
      icon: icons.forest,
      duration: '∞',
      description: 'Peaceful forest with birdsong',
      color: colors.success,
    },
    {
      id: 4,
      name: 'White Noise',
      category: 'ambient',
      icon: icons.whiteNoise,
      duration: '∞',
      description: 'Consistent white noise frequency',
      color: colors.textSecondary,
    },
    {
      id: 5,
      name: 'Piano Melody',
      category: 'music',
      icon: icons.piano,
      duration: '30:00',
      description: 'Soft piano for peaceful sleep',
      color: colors.secondary,
    },
    {
      id: 6,
      name: 'Meditation Music',
      category: 'music',
      icon: icons.meditation,
      duration: '45:00',
      description: 'Guided meditation soundscape',
      color: colors.primary,
    },
  ];

  const categories = [
    { id: 'all', name: 'All Sounds', icon: icons.sounds },
    { id: 'nature', name: 'Nature', icon: icons.forest },
    { id: 'ambient', name: 'Ambient', icon: icons.whiteNoise },
    { id: 'music', name: 'Music', icon: icons.piano },
  ];

  const filteredSounds = selectedCategory === 'all' 
    ? sleepSounds 
    : sleepSounds.filter(sound => sound.category === selectedCategory);

  const playSound = (sound) => {
    toggleSound(sound.name.toLowerCase().replace(/\s+/g, ''));
  };

  const stopSound = () => {
    toggleSound(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[
            styles.headerContent,
            {
              opacity: headerAnim,
              transform: [{ translateY: headerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-30, 0]
              }) }]
            }
          ]}>
            <Text style={styles.title}>Sleep Sounds</Text>
            <Text style={styles.subtitle}>Relaxing sounds for better sleep</Text>
          </Animated.View>
        </LinearGradient>

        {/* Categories */}
        <Animated.View style={[
          styles.section,
          {
            opacity: soundsAnim,
            transform: [{ translateY: soundsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.categories}>
              {categories.map(category => (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.categoryChip,
                    selectedCategory === category.id && styles.categoryChipActive
                  ]}
                  onPress={() => setSelectedCategory(category.id)}
                >
                  <TextIcon 
                    name={category.icon} 
                    size={16} 
                    color={selectedCategory === category.id ? colors.textLight : colors.primary} 
                  />
                  <Text style={[
                    styles.categoryText,
                    selectedCategory === category.id && styles.categoryTextActive
                  ]}>
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </Animated.View>

        {/* Current Playing */}
        {soundEnabled && currentSound && (
          <Animated.View style={[
            styles.section,
            {
              opacity: playerAnim,
              transform: [{ translateY: playerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [30, 0]
              }) }]
            }
          ]}>
            <Text style={styles.sectionTitle}>Now Playing</Text>
            <View style={styles.playerCard}>
              <View style={styles.playerHeader}>
                <View style={styles.playerInfo}>
                  <Text style={styles.playerTitle}>
                    {sleepSounds.find(s => s.name.toLowerCase().replace(/\s+/g, '') === currentSound)?.name || 'Unknown'}
                  </Text>
                  <Text style={styles.playerSubtitle}>Sleep sound • ∞ duration</Text>
                </View>
                <TouchableOpacity style={styles.stopButton} onPress={stopSound}>
                  <TextIcon name={icons.stop} size={20} color={colors.error} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.volumeControl}>
                <TextIcon name={icons.sounds} size={20} color={colors.primary} />
                <TouchableOpacity onPress={() => setVolume(Math.max(0, volume - 0.1))}>
                  <Text style={styles.volumeButton}>-</Text>
                </TouchableOpacity>
                <Text style={styles.volumeText}>{Math.round(volume * 100)}%</Text>
                <TouchableOpacity onPress={() => setVolume(Math.min(1, volume + 0.1))}>
                  <Text style={styles.volumeButton}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        )}

        {/* Sounds List */}
        <Animated.View style={[
          styles.section,
          {
            opacity: soundsAnim,
            transform: [{ translateY: soundsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Available Sounds</Text>
          <View style={styles.soundsGrid}>
            {filteredSounds.map(sound => (
              <TouchableOpacity
                key={sound.id}
                style={[
                  styles.soundCard,
                  currentSound === sound.name.toLowerCase().replace(/\s+/g, '') && styles.soundCardActive
                ]}
                onPress={() => playSound(sound)}
              >
                <View style={[styles.soundIcon, { backgroundColor: sound.color + '20' }]}>
                  <TextIcon name={sound.icon} size={32} color={sound.color} />
                </View>
                <Text style={styles.soundName}>{sound.name}</Text>
                <Text style={styles.soundDuration}>{sound.duration}</Text>
                <Text style={styles.soundDescription}>{sound.description}</Text>
                <View style={styles.soundFooter}>
                  <TextIcon 
                    name={soundEnabled && currentSound === sound.name.toLowerCase().replace(/\s+/g, '') ? icons.pause : icons.play} 
                    size={20} 
                    color={soundEnabled && currentSound === sound.name.toLowerCase().replace(/\s+/g, '') ? colors.error : colors.primary} 
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Tips */}
        <Animated.View style={[
          styles.section,
          {
            opacity: playerAnim,
            transform: [{ translateY: playerAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Sleep Sound Tips</Text>
          <View style={styles.tipsCard}>
            <View style={styles.tipItem}>
              <TextIcon name={icons.info} size={20} color={colors.primary} />
              <Text style={styles.tipText}>Use consistent sounds to create a sleep routine</Text>
            </View>
            <View style={styles.tipItem}>
              <TextIcon name={icons.volume} size={20} color={colors.primary} />
              <Text style={styles.tipText}>Keep volume low enough to be soothing, not disruptive</Text>
            </View>
            <View style={styles.tipItem}>
              <TextIcon name={icons.timer} size={20} color={colors.primary} />
              <Text style={styles.tipText}>Set a sleep timer to stop sounds automatically</Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 30,
  },
  headerContent: {
    padding: spacing.lg,
  },
  title: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  categories: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  categoryTextActive: {
    color: colors.textLight,
  },
  playerCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadowLarge,
  },
  playerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  playerInfo: {
    flex: 1,
  },
  playerTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  playerSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  stopButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.error + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  volumeControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  volumeButton: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
    paddingHorizontal: spacing.md,
  },
  volumeText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    minWidth: 40,
    textAlign: 'center',
  },
  soundsGrid: {
    gap: spacing.md,
  },
  soundCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  soundCardActive: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  soundIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  soundName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  soundDuration: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  soundDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  soundFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  tipsCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  tipText: {
    flex: 1,
    marginLeft: spacing.md,
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    lineHeight: 20,
  },
});

export default SoundsScreen;
