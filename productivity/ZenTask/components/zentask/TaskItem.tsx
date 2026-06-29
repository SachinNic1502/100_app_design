import React from 'react';
import { View, Text, Pressable, Dimensions } from 'react-native';
import { PlayCircle, CheckCircle2 } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Task } from '../../store/useZenTaskStore';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring, 
  withTiming, 
  runOnJS 
} from 'react-native-reanimated';
import { PanGestureHandler } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

interface TaskItemProps {
  task: Task;
  onComplete: (id: string) => void;
}

export function TaskItem({ task, onComplete }: TaskItemProps) {
  const router = useRouter();
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);
  const height = useSharedValue(80);

  const handleComplete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onComplete(task.id);
  };

  const panGestureEvent = (event: any) => {
    if (event.nativeEvent.translationX > 0) {
      translateX.value = event.nativeEvent.translationX;
    }
  };

  const panGestureEnded = (event: any) => {
    if (event.nativeEvent.translationX > SWIPE_THRESHOLD) {
      translateX.value = withTiming(SCREEN_WIDTH, { duration: 300 });
      opacity.value = withTiming(0, { duration: 300 });
      height.value = withTiming(0, { duration: 300 }, () => {
        runOnJS(handleComplete)();
      });
    } else {
      translateX.value = withSpring(0);
    }
  };

  const rStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    height: height.value,
    marginBottom: height.value > 0 ? 12 : 0,
  }));

  return (
    <Animated.View style={[containerStyle]} className="relative justify-center">
      {/* Background Checkmark Layer */}
      <View className="absolute left-0 right-0 h-[80px] bg-success/20 rounded-2xl flex-row items-center px-6">
        <CheckCircle2 color="#34D399" size={28} />
      </View>

      <PanGestureHandler onGestureEvent={panGestureEvent} onHandlerStateChange={panGestureEnded}>
        <Animated.View style={rStyle}>
          <View className="bg-card w-full h-[80px] rounded-2xl border border-slate-700/50 flex-row items-center justify-between px-4 shadow-lg">
            <View className="flex-1 mr-4">
              <Text className="text-neutral-lead font-inter text-base mb-1" numberOfLines={1}>
                {task.title}
              </Text>
              <Text className="text-neutral-muted font-mono text-xs">
                Spent: {Math.floor(task.focusTimeSpent / 60)}m
              </Text>
            </View>
            
            <Pressable 
              onPress={() => router.push(`/timer/${task.id}`)}
              className="w-12 h-12 rounded-full bg-primary-start/20 items-center justify-center active:bg-primary-start/40"
            >
              <PlayCircle color="#8B5CF6" size={24} />
            </Pressable>
          </View>
        </Animated.View>
      </PanGestureHandler>
    </Animated.View>
  );
}
