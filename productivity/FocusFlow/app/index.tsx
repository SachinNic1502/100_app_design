import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { Play, Pause, Save, Plus, Bookmark, RotateCcw, SkipForward, Timer as PomodoroIcon } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useFocusFlowStore, PomodoroMode } from '../store/useFocusFlowStore';
import { SoundCard } from '../components/mixer/SoundCard';
import { GlassCard } from '../components/ui/GlassCard';
import { GradientButton } from '../components/ui/GradientButton';
import { AppHeader } from '../components/ui/AppHeader';
import { SuccessModal } from '../components/ui/SuccessModal';

export default function MixerDashboard() {
  const router = useRouter();
  const { 
    sounds, isTimerRunning, toggleTimer, resetTimer, duration, setTimer, saveCurrentAsPreset, tick,
    isPomodoroEnabled, currentPomodoroMode, togglePomodoro, skipSession, sessionCount,
    isSessionComplete, dismissSessionComplete 
  } = useFocusFlowStore();


  
  // Timer countdown effect
  useEffect(() => {
    let interval: any;
    if (isTimerRunning) {
      interval = setInterval(() => {
        tick();
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, tick]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getModeLabel = (mode: PomodoroMode) => {
    switch(mode) {
      case 'work': return 'Deep Work';
      case 'shortBreak': return 'Short Break';
      case 'longBreak': return 'Long Break';
      default: return 'Focus';
    }
  };

  const handleSaveMix = () => {
    const activeCount = sounds.filter(s => s.isActive).length;
    if (activeCount === 0) return;
    saveCurrentAsPreset(`Quick Mix ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
    router.push('/presets');
  };

  return (
    <View className="flex-1 bg-surface">
      <SafeAreaView className="flex-1" edges={['top']}>
        <AppHeader 
          title="FocusFlow" 
          rightAction={
            <TouchableOpacity onPress={() => router.push('/presets')}>
              <Bookmark size={24} color="#F8FAFC" />
            </TouchableOpacity>
          } 
        />

        <ScrollView 
          className="flex-1 px-6" 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 150 }}
        >
          {/* Quick Timer Card */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 800 }}
          >
            <GlassCard className="mt-4 p-6 relative overflow-hidden">
              <View className="flex-row items-center justify-between mb-4">
                <View>
                  <Text className="text-slate-400 font-inter text-[10px] uppercase tracking-widest mb-1">
                    {isPomodoroEnabled ? getModeLabel(currentPomodoroMode) : 'Focus Session'}
                  </Text>
                  <Text className="text-neutral-lead font-mono text-4xl">
                    {formatTime(duration)}
                  </Text>
                </View>
                
                <View className="flex-row items-center">
                  <TouchableOpacity 
                    onPress={resetTimer}
                    className="w-10 h-10 rounded-full bg-slate-800 items-center justify-center mr-3"
                  >
                    <RotateCcw size={20} color="#94A3B8" />
                  </TouchableOpacity>

                  {isPomodoroEnabled && (
                    <TouchableOpacity 
                      onPress={skipSession}
                      className="w-10 h-10 rounded-full bg-slate-800 items-center justify-center mr-3"
                    >
                      <SkipForward size={20} color="#94A3B8" />
                    </TouchableOpacity>
                  )}
                  
                  <TouchableOpacity 
                    onPress={toggleTimer}
                    className={`w-14 h-14 rounded-full items-center justify-center shadow-lg ${
                      isTimerRunning ? 'bg-slate-800' : 'bg-primary-start'
                    }`}
                  >
                    {isTimerRunning ? (
                      <Pause size={28} color="#F8FAFC" fill="#F8FAFC" />
                    ) : (
                      <Play size={28} color="#F8FAFC" fill="#F8FAFC" />
                    )}
                  </TouchableOpacity>
                </View>
              </View>


              {/* Pomodoro Progress or Session Count */}
              <View className="flex-row items-center justify-between mt-2">
                <View className="flex-row items-center">
                  <TouchableOpacity 
                    onPress={togglePomodoro}
                    className={`flex-row items-center px-3 py-1.5 rounded-full ${
                      isPomodoroEnabled ? 'bg-indigo-500/20' : 'bg-slate-800/50'
                    }`}
                  >
                    <PomodoroIcon size={14} color={isPomodoroEnabled ? '#818CF8' : '#94A3B8'} />
                    <Text className={`font-inter text-[11px] ml-1.5 ${
                      isPomodoroEnabled ? 'text-indigo-300' : 'text-slate-400'
                    }`}>
                      {isPomodoroEnabled ? 'Pomodoro On' : 'Standard Mode'}
                    </Text>
                  </TouchableOpacity>
                  
                  {isPomodoroEnabled && (
                    <Text className="text-slate-500 font-inter text-[11px] ml-4">
                      Session #{sessionCount + 1}
                    </Text>
                  )}
                </View>

                {!isPomodoroEnabled && (
                  <View className="flex-row items-center gap-2">
                    {[60, 900, 1500, 2700].map((t) => (
                      <TouchableOpacity 
                        key={t}
                        onPress={() => setTimer(t)}

                        className={`px-2 py-1 rounded-md ${duration === t ? 'bg-primary-start' : 'bg-slate-800/50'}`}
                      >
                        <Text className="text-[10px] text-white font-inter">
                          {t === 60 ? '1m' : `${t/60}m`}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

            </GlassCard>
          </MotiView>

          {/* Section Title */}
          <View className="flex-row items-center justify-between mt-8 mb-6">
            <Text className="text-neutral-lead font-outfit text-xl">Soundscape Mixer</Text>
            <TouchableOpacity className="flex-row items-center">
              <Plus size={18} color="#3B82F6" />
              <Text className="text-primary-start font-inter text-sm ml-1">Add Sound</Text>
            </TouchableOpacity>
          </View>

          {/* Sound Grid */}
          <View className="flex-row flex-wrap justify-between">
            {sounds.map((sound) => (
              <SoundCard 
                key={sound.id}
                id={sound.id}
                name={sound.name}
                icon={sound.icon}
                volume={sound.volume}
                isActive={sound.isActive}
              />
            ))}
          </View>
        </ScrollView>


        {/* Floating Save Button */}
        <View className="absolute bottom-10 left-6 right-6">
          <GradientButton 
            onPress={handleSaveMix}
          >
            <View className="flex-row items-center justify-center">
              <Save size={20} color="#F8FAFC" />
              <Text className="text-neutral-lead font-outfitSemi text-lg ml-2">Save Current Mix</Text>
            </View>
          </GradientButton>
        </View>

      </SafeAreaView>

      <SuccessModal 
        isVisible={isSessionComplete}
        onDismiss={dismissSessionComplete}
        mode={isPomodoroEnabled ? getModeLabel(currentPomodoroMode) : 'Focus'}
      />
    </View>
  );
}



