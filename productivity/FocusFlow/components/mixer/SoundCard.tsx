import React, { useEffect, useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring, 
  withRepeat, 
  withTiming,
  Easing
} from 'react-native-reanimated';
import { MotiView } from 'moti';
import { CloudRain, Waves, Leaf, Flame, Wind, Coffee, Music, Moon, Keyboard, Book, Bell } from 'lucide-react-native';
import { Audio } from 'expo-av';
import { useFocusFlowStore } from '../../store/useFocusFlowStore';
import { AMBIENT_SOUNDS } from '../../constants/sounds';

const { width } = Dimensions.get('window');

const ICON_MAP = {
  'cloud-rain': CloudRain,
  'waves': Waves,
  'leaf': Leaf,
  'flame': Flame,
  'wind': Wind,
  'coffee': Coffee,
  'moon': Moon,
  'keyboard': Keyboard,
  'book': Book,
  'bell': Bell,
};


interface Props {
  id: string;
  name: string;
  icon: string;
  volume: number;
  isActive: boolean;
}

export const SoundCard: React.FC<Props> = ({ id, name, icon, volume, isActive }) => {
  const { toggleSound, updateVolume } = useFocusFlowStore();
  const IconComponent = ICON_MAP[icon as keyof typeof ICON_MAP] || Music;
  const soundRef = useRef<Audio.Sound | null>(null);
  
  const bars = Array.from({ length: 8 });

  useEffect(() => {
    let isMounted = true;
    
    async function setupAudio() {
      // Cleanup existing sound if any
      if (soundRef.current) {
        try {
          const status = await soundRef.current.getStatusAsync();
          if (status.isLoaded) {
            await soundRef.current.stopAsync();
            await soundRef.current.unloadAsync();
          }
        } catch (e) {
          console.log('Cleanup error:', e);
        }
        soundRef.current = null;
      }

      if (isActive && isMounted) {
        try {
          const soundUrl = AMBIENT_SOUNDS[id as keyof typeof AMBIENT_SOUNDS];
          if (!soundUrl) return;

          const { sound } = await Audio.Sound.createAsync(
            { uri: soundUrl },
            { shouldPlay: false, isLooping: true, volume: volume }
          );
          
          if (!isMounted) {
            await sound.unloadAsync();
          } else {
            soundRef.current = sound;
            if (isActive) {
              try {
                await sound.playAsync();
              } catch (e) {
                console.warn('Autoplay blocked: User must interact with document first.');
              }
            }
          }

        } catch (error) {
          console.error('Error loading sound:', error);
        }
      }
    }

    setupAudio();

    return () => {
      isMounted = false;
      if (soundRef.current) {
        soundRef.current.unloadAsync().catch(() => {});
      }
    };
  }, [isActive, id]);

  useEffect(() => {
    async function updateVol() {
      if (soundRef.current && isActive) {
        try {
          const status = await soundRef.current.getStatusAsync();
          if (status.isLoaded) {
            await soundRef.current.setVolumeAsync(volume);
          }
        } catch (e) {}
      }
    }
    updateVol();
  }, [volume, isActive]);


  return (
    <TouchableOpacity 
      activeOpacity={0.9}
      onPress={() => toggleSound(id)}
      className={`w-[48%] mb-4 p-5 rounded-3xl border ${
        isActive ? 'bg-indigo-900/40 border-primary-start' : 'bg-card border-slate-700/50'
      }`}
    >
      <View className="flex-row justify-between items-center mb-4">
        <View className={`p-3 rounded-2xl ${isActive ? 'bg-primary-start/20' : 'bg-slate-800/50'}`}>
          <IconComponent 
            size={24} 
            color={isActive ? '#3B82F6' : '#94A3B8'} 
            strokeWidth={1.5} 
          />
        </View>
        
        {isActive && (
          <MotiView
            from={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-2 h-2 rounded-full bg-success"
          />
        )}
      </View>

      <Text className={`font-outfit text-base mb-4 ${isActive ? 'text-neutral-lead' : 'text-neutral-muted'}`}>
        {name}
      </Text>

      {/* Interactive Waveform Slider (Simulated) */}
      <View className="h-16 flex-row items-end justify-between px-1">
        {bars.map((_, i) => (
          <WaveBar 
            key={i} 
            index={i} 
            isActive={isActive} 
            volume={volume} 
          />
        ))}
      </View>
    </TouchableOpacity>
  );
};

const WaveBar = ({ isActive, volume }: any) => {
  const height = useSharedValue(8);

  useEffect(() => {
    if (isActive) {
      const baseHeight = 15 + Math.random() * 20;
      height.value = withRepeat(
        withTiming(baseHeight + (20 * volume * Math.random()), { 
          duration: 400 + Math.random() * 600,
          easing: Easing.inOut(Easing.sin)
        }),
        -1,
        true
      );
    } else {
      height.value = withSpring(8);
    }
  }, [isActive, volume]);

  const animatedStyle = useAnimatedStyle(() => ({
    height: height.value,
    opacity: isActive ? 0.6 + (volume * 0.4) : 0.2,
    backgroundColor: isActive ? '#3B82F6' : '#475569',
  }));

  return (
    <Animated.View 
      style={[
        { width: width * 0.02, borderRadius: 2 },
        animatedStyle
      ]}
    />
  );
};

