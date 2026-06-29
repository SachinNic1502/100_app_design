import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Trash2, Play, ChevronRight, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useFocusFlowStore } from '../store/useFocusFlowStore';
import { GlassCard } from '../components/ui/GlassCard';
import { AppHeader } from '../components/ui/AppHeader';

export default function PresetsScreen() {
  const router = useRouter();
  const { presets, applyPreset, deletePreset, activePresetId } = useFocusFlowStore();

  return (
    <View className="flex-1 bg-surface">
      <SafeAreaView className="flex-1" edges={['top']}>
        <AppHeader 
          title="Saved Presets" 
          showBack={true}
        />

        <ScrollView className="flex-1 px-6 mt-4">
          {presets.length === 0 ? (
            <View className="flex-1 items-center justify-center mt-20">
              <Text className="text-neutral-muted font-inter text-center">
                No presets saved yet.{"\n"}Mix some sounds and save them to see them here!
              </Text>
            </View>
          ) : (
            presets.map((preset) => (
              <GlassCard 
                key={preset.id} 
                className={`mb-4 p-5 flex-row items-center justify-between border ${
                  activePresetId === preset.id ? 'border-primary-start' : 'border-slate-700/50'
                }`}
              >
                <TouchableOpacity 
                  className="flex-1 flex-row items-center"
                  onPress={() => {
                    applyPreset(preset.id);
                    router.back();
                  }}
                >
                  <View className="w-10 h-10 rounded-full bg-primary-start/10 items-center justify-center mr-4">
                    <Play size={20} color="#3B82F6" fill="#3B82F6" />
                  </View>
                  <View>
                    <Text className="text-neutral-lead font-outfit text-lg">{preset.name}</Text>
                    <Text className="text-neutral-muted font-inter text-xs">
                      {preset.sounds.filter(s => s.isActive).length} active sounds
                    </Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={() => deletePreset(preset.id)}
                  className="p-2"
                >
                  <Trash2 size={18} color="#94A3B8" />
                </TouchableOpacity>
              </GlassCard>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
