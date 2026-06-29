import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions, Modal, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { MotiView, AnimatePresence } from 'moti';
import { Zap, Wind, DollarSign, Heart, Plus, Trophy, Flame, X, CheckCircle2, Shield, Crown, Star, TrendingUp, Sparkles } from 'lucide-react-native';
import { useHabitHeroStore, Habit } from '../store/useHabitHeroStore';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const HERO_QUOTES = [
  "Stay focused, one day at a time.",
  "Small steps lead to big results.",
  "Keep going, you're doing great.",
  "Consistency is the key to success."
];

export default function HabitHeroDashboard() {
  const router = useRouter();
  const { habits, xp, level, toggleHabit, addHabit } = useHabitHeroStore();

  // Local UI State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [prevLevel, setPrevLevel] = useState(level);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentQuote] = useState(HERO_QUOTES[Math.floor(Math.random() * HERO_QUOTES.length)]);

  // New Habit State
  const [newName, setNewName] = useState('');
  const [newGoal, setNewGoal] = useState('');
  const [newCategory, setNewCategory] = useState<string>('Mind');

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (level > prevLevel) {
      setShowLevelUp(true);
      setPrevLevel(level);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  }, [level]);

  const handleToggle = (id: string) => {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;
    const isNowDone = !habit.completedDays.includes(today);
    toggleHabit(id, today);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    if (isNowDone) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  };

  const CATEGORY_COLORS: any = {
    Mind: '#38BDF8',
    Body: '#F43F5E',
    Wealth: '#F59E0B',
    Spirit: '#8B5CF6'
  };

  const handleAddHabit = () => {
    if (!newName || !newGoal) return;
    addHabit({
      name: newName,
      goal: newGoal,
      category: newCategory as Habit['category'],
      icon: newCategory === 'Wealth' ? 'DollarSign' : (newCategory === 'Mind' ? 'Wind' : (newCategory === 'Body' ? 'Heart' : 'Zap')),
      color: CATEGORY_COLORS[newCategory] || '#F59E0B',
      type: 'daily'
    });

    setNewName('');
    setNewGoal('');
    setNewCategory('Mind');
    setIsAddModalOpen(false);
  };

  const currentLevelProgress = (xp % 100);
  const filteredHabits = selectedCategory
    ? habits.filter(h => h.category === selectedCategory)
    : habits;

  return (
    <View className="flex-1 bg-[#FFFBF7] items-center">
      <View className="w-full max-w-2xl flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Main User Card */}
          <View className="px-6 pt-16 pb-8">
            <MotiView 
              from={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-[40px] p-6 shadow-xl shadow-amber-100 relative overflow-hidden border border-slate-50"
            >
              <View className="absolute -top-10 -right-10 opacity-5">
                <Shield size={200} stroke="#0F172A" />
              </View>
              
              <View className="flex-row items-center mb-6">
                <View className="w-14 h-14 bg-amber-500 rounded-2xl items-center justify-center mr-4 shadow-lg shadow-amber-500/20">
                  <Star size={28} stroke="#FFFFFF" fill="#FFFFFF" />
                </View>
                <View>
                  <Text className="text-amber-600 font-mono text-xs uppercase tracking-widest font-bold">Level {level} Explorer</Text>
                  <Text className="text-slate-900 font-outfit text-2xl">Sachin Rathod</Text>
                </View>
              </View>

              <View className="h-2 bg-slate-100 rounded-full overflow-hidden mb-2">
                <MotiView 
                  animate={{ width: `${currentLevelProgress}%` }}
                  className="h-full bg-amber-500"
                />
              </View>
              <View className="flex-row justify-between">
                <Text className="text-slate-400 font-mono text-[10px]">{xp} XP</Text>
                <View className="flex-row items-center">
                  <Text className="text-slate-400 font-mono text-[10px]">{100 - currentLevelProgress} XP to Lvl {level + 1}</Text>
                </View>
              </View>
            </MotiView>
          </View>


          {/* Goals and Quote */}
          <View className="px-6 mb-8">
            <View className="bg-white p-4 rounded-3xl border border-slate-100 flex-row items-center mb-6 shadow-sm">
              <View className="w-10 h-10 bg-amber-50 rounded-xl items-center justify-center mr-3">
                <Sparkles size={20} stroke="#F59E0B" />
              </View>
              <Text className="flex-1 text-slate-500 font-inter text-sm italic">{currentQuote}</Text>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
              {['All', 'Mind', 'Body', 'Wealth', 'Spirit'].map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat === 'All' ? null : cat as string)}
                  className={`mr-3 px-6 py-3 rounded-2xl border transition-all ${selectedCategory === cat || (cat === 'All' && !selectedCategory) ? 'bg-slate-900 border-slate-900 shadow-md' : 'bg-white border-slate-100'}`}
                >
                  <Text className={`font-outfitSemi text-sm ${selectedCategory === cat || (cat === 'All' && !selectedCategory) ? 'text-white' : 'text-slate-400'}`}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Habit Feed */}
          <View className="px-6 pb-24">
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-slate-900 font-outfit text-xl">Daily Habits</Text>
              <View className="bg-rose-50 px-3 py-1 rounded-full flex-row items-center">
                <Flame size={14} stroke="#F43F5E" />
                <Text className="text-rose-600 font-outfitSemi text-xs ml-1">Current Streak</Text>
              </View>
            </View>

            <View className="flex-row flex-wrap justify-between">
              {filteredHabits.map((habit, index) => (
                <View key={habit.id} className="w-full md:w-[48%] mb-4">
                  <HabitCard
                    habit={habit}
                    index={index}
                    isDone={habit.completedDays.includes(today)}
                    onToggle={() => handleToggle(habit.id)}
                  />
                </View>
              ))}
            </View>

            {/* Ranking Teaser Card */}
            <MotiView
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              className="mt-6 bg-slate-100 rounded-[32px] p-6 border border-slate-200"
            >
              <View className="flex-row justify-between items-center mb-2">
                <Text className="text-slate-900 font-outfit text-sm">Your Progress</Text>
                <TrendingUp size={16} stroke="#64748B" />
              </View>
              <Text className="text-slate-600 font-outfitSemi text-xl">Top 4% of Users</Text>
              <Text className="text-slate-400 font-inter text-xs mt-1">Keep it up! you are 120 XP away from the next level.</Text>
            </MotiView>
          </View>
        </ScrollView>
      </View>

      {/* Confetti Overlay */}
      <AnimatePresence>
        {showConfetti && (
          <View className="absolute inset-0 pointer-events-none items-center justify-center">
            {[...Array(24)].map((_, i) => (
              <ConfettiParticle key={i} />
            ))}
          </View>
        )}
      </AnimatePresence>

      {/* Level Up Modal */}
      <Modal visible={showLevelUp} animationType="fade" transparent>
        <View className="flex-1 bg-slate-900/95 items-center justify-center p-8">
          <MotiView
            from={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="items-center"
          >
            <View className="w-32 h-32 bg-amber-500 rounded-full items-center justify-center mb-6 shadow-2xl shadow-amber-500/50">
              <Trophy size={64} stroke="#FFFFFF" />
            </View>
            <Text className="text-white font-outfit text-4xl text-center mb-2">Level Up!</Text>
            <Text className="text-amber-500 font-outfitSemi text-xl mb-8">You reached Level {level}</Text>

            <View className="bg-white/10 p-6 rounded-[32px] w-full items-center mb-10">
              <Text className="text-white/60 font-inter text-sm mb-4">NEW STUFF</Text>
              <View className="flex-row space-x-4">
                <View className="items-center bg-white/5 p-4 rounded-2xl w-24">
                  <Star size={24} stroke="#F59E0B" />
                  <Text className="text-white font-mono text-xs mt-2">+1 Point</Text>
                </View>
                <View className="items-center bg-white/5 p-4 rounded-2xl w-24 ml-2">
                  <Heart size={24} stroke="#F59E0B" />
                  <Text className="text-white font-mono text-xs mt-2">New Icon</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              className="bg-amber-500 px-12 py-4 rounded-2xl shadow-lg shadow-amber-500/30"
              onPress={() => setShowLevelUp(false)}
            >
              <Text className="text-white font-outfitSemi text-lg">Continue</Text>
            </TouchableOpacity>
          </MotiView>
        </View>
      </Modal>

      {/* FAB Container */}
      <View className="absolute bottom-10 right-8 md:right-auto md:left-1/2 md:-ml-8">
        <TouchableOpacity
          activeOpacity={0.8}
          className="w-16 h-16 bg-slate-900 rounded-3xl items-center justify-center shadow-2xl transition-transform"
          onPress={() => setIsAddModalOpen(true)}
        >
          <Plus size={32} stroke="#FFFFFF" />
        </TouchableOpacity>
      </View>


      {/* Add Habit Modal */}
      <Modal visible={isAddModalOpen} animationType="slide" transparent>
        <View className="flex-1 bg-black/40 justify-end">
          <View className="bg-white rounded-t-[40px] p-8 pb-12">
            <View className="flex-row justify-between items-center mb-8">
              <Text className="text-slate-900 font-outfit text-2xl">New Habit</Text>
              <TouchableOpacity onPress={() => setIsAddModalOpen(false)}>
                <X stroke="#94A3B8" />
              </TouchableOpacity>
            </View>

            <Text className="text-slate-400 font-inter text-xs uppercase tracking-widest mb-2 ml-1">Habit Name</Text>
            <TextInput
              placeholder="e.g. Morning Walk"
              className="bg-slate-50 p-4 rounded-2xl mb-6 font-inter text-slate-900 border border-slate-100"
              value={newName}
              onChangeText={setNewName}
            />

            <Text className="text-slate-400 font-inter text-xs uppercase tracking-widest mb-2 ml-1">Daily Goal</Text>
            <TextInput
              placeholder="e.g. 2 kilometers"
              className="bg-slate-50 p-4 rounded-2xl mb-6 font-inter text-slate-900 border border-slate-100"
              value={newGoal}
              onChangeText={setNewGoal}
            />

            <Text className="text-slate-400 font-inter text-xs uppercase tracking-widest mb-4 ml-1">Category</Text>
            <View className="flex-row flex-wrap mb-8">
              {['Mind', 'Body', 'Wealth', 'Spirit'].map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setNewCategory(cat as any)}
                  className={`mr-2 mb-2 px-5 py-3 rounded-2xl border ${newCategory === cat ? 'bg-slate-900 border-slate-900' : 'bg-white border-slate-100'}`}
                >
                  <Text className={`font-outfitSemi text-xs ${newCategory === cat ? 'text-white' : 'text-slate-400'}`}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              className="bg-amber-500 h-16 rounded-2xl items-center justify-center shadow-lg shadow-amber-500/30"
              onPress={handleAddHabit}
            >
              <Text className="text-white font-outfitSemi text-lg">Create Habit</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>
    </View>
  );
}

const HabitCard = ({ habit, index, isDone, onToggle }: any) => {

  const Icon = { Zap, Wind, DollarSign, Heart }[habit.icon] || Zap;

  return (
    <MotiView
      from={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', delay: index * 100 }}
      className="mb-4"
    >
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onToggle}
        className={`p-[1px] rounded-[32px] overflow-hidden ${isDone ? 'bg-teal-500 shadow-lg shadow-teal-500/20' : 'bg-slate-100'}`}
      >
        <View className="bg-white rounded-[31px] p-4 flex-row items-center justify-between">
          <View className="flex-row items-center flex-1 pr-4">
            <View
              className="w-12 h-12 rounded-2xl items-center justify-center mr-3 flex-shrink-0"
              style={{ backgroundColor: isDone ? '#F0FDFA' : habit.color + '15' }}
            >
              {isDone ? <CheckCircle2 size={24} stroke="#14B8A6" /> : <Icon size={24} stroke={habit.color} />}
            </View>
            <View className="flex-1">
              <View className="flex-row items-center flex-wrap">
                <Text
                  numberOfLines={1}
                  className={`font-outfitSemi text-base md:text-lg flex-shrink ${isDone ? 'text-teal-900 line-through opacity-60' : 'text-slate-900'}`}
                >
                  {habit.name}
                </Text>
                {isDone && (
                  <MotiView from={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} className="ml-2">
                    <View className="bg-teal-50 px-2 py-0.5 rounded-full">
                      <Text className="text-teal-600 font-mono text-[9px] font-bold">+15 XP</Text>
                    </View>
                  </MotiView>
                )}
              </View>
              <Text
                numberOfLines={1}
                className="text-slate-400 font-inter text-xs mt-0.5"
              >
                {habit.goal}
              </Text>
            </View>
          </View>

          <View className="items-end flex-shrink-0">
            <View className="flex-row items-center">
              <Flame size={10} stroke={isDone ? "#14B8A6" : "#94A3B8"} className="mr-1" />
              <Text className={`font-mono text-[10px] font-bold ${isDone ? 'text-teal-500' : 'text-slate-400'}`}>
                {habit.streak}D
              </Text>
            </View>
            <View className={`w-8 h-1 rounded-full mt-2 ${isDone ? 'bg-teal-500' : 'bg-slate-100'}`} />
          </View>
        </View>
      </TouchableOpacity>
    </MotiView>
  );
};


const ConfettiParticle = () => {
  const angle = Math.random() * Math.PI * 2;
  const dist = Math.random() * 200 + 100;
  const color = ['#F59E0B', '#14B8A6', '#8B5CF6', '#F43F5E'][Math.floor(Math.random() * 4)];

  return (
    <MotiView
      from={{ opacity: 1, scale: 1, translateX: 0, translateY: 0, rotate: '0deg' }}
      animate={{
        opacity: 0,
        scale: 0.5,
        translateX: Math.cos(angle) * dist,
        translateY: Math.sin(angle) * dist - 150,
        rotate: '360deg'
      }}
      transition={{ type: 'timing', duration: 2000 }}
      className="absolute w-2 h-4 rounded-sm"
      style={{ backgroundColor: color }}
    />
  );
};
