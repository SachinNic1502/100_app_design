import React, { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { MotiView } from 'moti';
import { PauseCircle, PlayCircle, RotateCcw } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

interface PomodoroDialProps {
  initialSeconds: number;
  onSessionEnd: (accumulatedTime: number) => void;
  onUpdate: (secondsPassed: number) => void;
}

export function PomodoroDial({ initialSeconds, onSessionEnd, onUpdate }: PomodoroDialProps) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const [totalTime, setTotalTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(s => s - 1);
        setTotalTime(t => t + 1);
        onUpdate(1);
      }, 1000);
    } else if (secondsLeft === 0) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setIsActive(false);
      onSessionEnd(totalTime);
    }
    return () => clearInterval(interval);
  }, [isActive, secondsLeft]);

  const toggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsActive(!isActive);
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <View className="items-center justify-center py-10">
      <MotiView
        from={{ scale: 1, opacity: 0.8 }}
        animate={{ 
          scale: isActive ? 1.05 : 1, 
          opacity: isActive ? 1 : 0.8 
        }}
        transition={{
          type: 'timing',
          duration: 1500,
          loop: isActive,
        }}
        className="w-[280px] h-[280px] rounded-full border-4 border-slate-700/50 bg-card items-center justify-center shadow-2xl"
      >
        <Text className="font-mono text-6xl text-neutral-lead tracked-tight">
          {timeString}
        </Text>
        <Text className="font-inter text-neutral-muted mt-2 uppercase tracking-widest text-xs">
          {isActive ? 'Deep Work' : 'Paused'}
        </Text>
      </MotiView>
      
      <View className="flex-row items-center justify-center mt-12 space-x-8 gap-6">
        <Pressable 
          onPress={toggle}
          className="bg-primary-start/20 rounded-full p-4 active:bg-primary-start/40"
        >
          {isActive ? (
            <PauseCircle color="#F8FAFC" size={48} />
          ) : (
            <PlayCircle color="#F8FAFC" size={48} />
          )}
        </Pressable>
      </View>
    </View>
  );
}
