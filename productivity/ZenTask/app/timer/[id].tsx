import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AppHeader } from '../../components/ui/AppHeader';
import { PomodoroDial } from '../../components/zentask/PomodoroDial';
import { useZenTaskStore } from '../../store/useZenTaskStore';
import { X } from 'lucide-react-native';

export default function FocusTimer() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { tasks, updateFocusTime } = useZenTaskStore();
  
  const activeTask = tasks.find(t => t.id === id);
  const [sessionAccumulated, setSessionAccumulated] = useState(0);

  if (!activeTask) {
    return (
      <View className="flex-1 bg-surface items-center justify-center">
        <Text className="text-neutral-lead font-outfit text-xl">Task not found</Text>
      </View>
    );
  }

  const handleUpdate = (secs: number) => {
    setSessionAccumulated(prev => prev + secs);
  };

  const handleEndSession = (totalTime: number) => {
    updateFocusTime(activeTask.id, sessionAccumulated + totalTime);
    router.back();
  };

  const handleQuit = () => {
    updateFocusTime(activeTask.id, sessionAccumulated);
    router.back();
  };

  return (
    <View className="flex-1 bg-surface">
      <AppHeader 
        title="Deep Focus" 
        rightAction={
          <Pressable onPress={handleQuit} className="p-2 -mr-2">
            <X color="#94A3B8" size={24} />
          </Pressable>
        }
      />
      
      <View className="flex-1 items-center justify-center p-6 -mt-10">
        <Text className="text-neutral-lead font-outfit text-3xl mb-1 text-center" numberOfLines={2}>
          {activeTask.title}
        </Text>
        <Text className="text-neutral-muted font-inter text-base mb-12">
          Total focused so far: {Math.floor(activeTask.focusTimeSpent / 60)} minutes
        </Text>

        <PomodoroDial 
          initialSeconds={25 * 60} // 25 Min
          onUpdate={handleUpdate}
          onSessionEnd={handleEndSession}
        />
      </View>
    </View>
  );
}
