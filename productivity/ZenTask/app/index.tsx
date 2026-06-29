import React, { useState } from 'react';
import { View, Text, FlatList, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { AppHeader } from '../components/ui/AppHeader';
import { NeoInput } from '../components/ui/NeoInput';
import { TaskItem } from '../components/zentask/TaskItem';
import { useZenTaskStore } from '../store/useZenTaskStore';
import { BarChart3, Plus } from 'lucide-react-native';

export default function Dashboard() {
  const router = useRouter();
  const { tasks, addTask, completeTask } = useZenTaskStore();
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const activeTasks = tasks.filter(t => !t.isCompleted).sort((a, b) => b.createdAt - a.createdAt);

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      addTask(newTaskTitle);
      setNewTaskTitle('');
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-surface"
    >
      <AppHeader 
        title="ZenTask" 
        rightAction={
          <Pressable onPress={() => router.push('/analytics')}>
            <BarChart3 color="#94A3B8" size={24} />
          </Pressable>
        }
      />
      
      <View className="flex-1 px-6 pt-4">
        {activeTasks.length === 0 ? (
          <View className="flex-1 items-center justify-center opacity-50">
            <Text className="text-neutral-lead font-outfit text-2xl mb-2">Inbox Zero</Text>
            <Text className="text-neutral-muted font-inter text-center">
              You're all caught up. Take a deep breath or add a new task below.
            </Text>
          </View>
        ) : (
          <FlatList
            data={activeTasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TaskItem task={item} onComplete={completeTask} />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        )}
      </View>

      <View className="absolute bottom-0 w-full p-6 bg-surface/90 border-t border-slate-700/50 flex-row items-center gap-4">
        <NeoInput 
          className="flex-1"
          placeholder="I need to focus on..."
          value={newTaskTitle}
          onChangeText={setNewTaskTitle}
          onSubmitEditing={handleAddTask}
          returnKeyType="done"
        />
        <Pressable 
          onPress={handleAddTask}
          className="w-[50px] h-[50px] bg-primary-start rounded-xl items-center justify-center active:opacity-80"
        >
          <Plus color="#F8FAFC" size={24} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
