import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { AppHeader } from '../components/ui/AppHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { useZenTaskStore } from '../store/useZenTaskStore';
import { XCircle, CheckCircle } from 'lucide-react-native';

export default function Analytics() {
  const router = useRouter();
  const { tasks, totalFocusTime, totalTasksCompleted, clearCompleted } = useZenTaskStore();
  
  const completedTasks = tasks.filter(t => t.isCompleted);
  
  const formatHours = (secs: number) => (secs / 3600).toFixed(1);
  
  // Simple leveling system
  const currentLevel = Math.floor(totalFocusTime / 3600) + 1;
  const levelProgress = (totalFocusTime % 3600) / 3600;

  return (
    <View className="flex-1 bg-surface">
      <AppHeader title="Analytics" showBack />
      
      <ScrollView className="flex-1 px-6 pt-4">
        
        <GlassCard className="mb-6 p-6 overflow-hidden border-primary-start/30">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-neutral-muted font-inter text-xs uppercase tracking-[2px]">Current Status</Text>
              <Text className="text-neutral-lead font-outfit text-3xl">Level {currentLevel}</Text>
            </View>
            <View className="bg-primary-start/10 px-3 py-1 rounded-full border border-primary-start/20">
              <Text className="text-primary-start font-mono text-xs">Zen Master</Text>
            </View>
          </View>
          
          <View className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <View 
              className="h-full bg-primary-start" 
              style={{ width: `${levelProgress * 100}%` }}
            />
          </View>
          <Text className="text-neutral-muted font-inter text-[10px] mt-2 text-right">
            {(3600 - (totalFocusTime % 3600) / 60).toFixed(0)} mins to next level
          </Text>
        </GlassCard>

        <View className="flex-row gap-4 mb-8">
          <GlassCard className="flex-1 p-5 items-center">
            <Text className="text-neutral-lead font-mono text-4xl mb-1 text-center">
              {formatHours(totalFocusTime)}
            </Text>
            <Text className="text-primary-start font-inter text-[10px] text-center uppercase tracking-widest">
              Life-time Focus
            </Text>
          </GlassCard>

          <GlassCard className="flex-1 p-5 items-center bg-card">
            <Text className="text-neutral-lead font-mono text-4xl mb-1 text-center">
              {totalTasksCompleted}
            </Text>
            <Text className="text-success font-inter text-[10px] text-center uppercase tracking-widest">
              Total Cleared
            </Text>
          </GlassCard>
        </View>

        <Text className="text-neutral-lead font-outfit text-xl mb-4">Task History</Text>
        
        {completedTasks.length === 0 ? (
          <Text className="text-neutral-muted font-inter">No tasks completed yet.</Text>
        ) : (
          completedTasks.map(task => (
            <View key={task.id} className="mb-3 px-4 py-3 bg-slate-800/40 rounded-xl flex-row items-center border border-slate-700/50">
              <CheckCircle size={20} color="#34D399" />
              <View className="ml-3 flex-1">
                <Text className="text-neutral-lead font-inter text-base line-through opacity-70">
                  {task.title}
                </Text>
                <Text className="text-neutral-muted font-mono text-xs">
                  {Math.floor(task.focusTimeSpent / 60)} minutes spent
                </Text>
              </View>
            </View>
          ))
        )}

        {completedTasks.length > 0 && (
          <Pressable 
            onPress={clearCompleted}
            className="mt-8 mb-12 p-4 bg-red-900/30 border border-red-500/50 rounded-xl items-center flex-row justify-center space-x-2"
          >
            <XCircle size={20} color="#EF4444" />
            <Text className="text-red-400 font-inter font-bold uppercase tracking-widest">
              Clear History
            </Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}
