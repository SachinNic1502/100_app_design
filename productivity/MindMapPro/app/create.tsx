import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, useWindowDimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, BrainCircuit, Rocket, Layout, Sparkles, Zap } from 'lucide-react-native';
import { useMindMapStore } from '../store/useMindMapStore';
import { Container } from '../components/ui/Container';
import { NeoInput } from '../components/ui/NeoInput';
import { GradientButton } from '../components/ui/GradientButton';
import { useHaptics } from '../hooks/useHaptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView } from 'moti';

export default function CreateMindMap() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { addMap } = useMindMapStore();
  const { light, success } = useHaptics();

  const [title, setTitle] = useState('');
  const [startNode, setStartNode] = useState('');
  
  const isTablet = width > 768;
  const isDesktop = width > 1024;
  const isShort = height < 700;

  const handleCreate = () => {
    if (!title.trim()) return;
    
    success();
    const id = addMap(title, startNode.trim() || undefined);
    
    router.replace({ pathname: '/canvas/[id]', params: { id } });
  };

  const handleBack = () => {
    light();
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const horizontalPadding = isDesktop ? 80 : (isTablet ? 40 : 24);

  return (
    <Container gradientColors={['rgba(79, 70, 229, 0.08)', 'transparent']}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView 
          className="flex-1" 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ 
            flexGrow: 1,
            paddingHorizontal: horizontalPadding,
            paddingBottom: 60,
            paddingTop: Math.max(insets.top, 24) + (isDesktop ? 60 : 10)
          }}
        >
          <View style={{ width: '100%', maxWidth: isDesktop ? 900 : (isTablet ? 700 : '100%'), alignSelf: 'center' }}>
            <MotiView 
              from={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 20 }}
            >
              {/* Header Section */}
              <View className="flex-row items-center justify-between mb-8 md:mb-16">
                <TouchableOpacity 
                  onPress={handleBack}
                  className="w-12 h-12 bg-white border border-slate-200 rounded-2xl items-center justify-center shadow-sm"
                >
                  <ChevronLeft size={24} stroke="#0F172A" />
                </TouchableOpacity>
                <View className="items-center flex-1">
                  <Text className="text-slate-900 font-outfitSemi text-2xl md:text-5xl text-center leading-tight">Create New Map</Text>
                  <Text className="text-slate-500 font-inter text-xs md:text-sm mt-1 uppercase tracking-widest opacity-60">Initialize Neural Entry</Text>
                </View>
                <View className="w-12 h-12 items-center justify-center">
                  <Sparkles size={20} stroke="#4F46E5" />
                </View>
              </View>

              {/* Form Section */}
              <View className="space-y-6 md:space-y-12">
                {/* Info Box */}
                <View className={`bg-white/40 border border-slate-100 p-8 md:p-14 rounded-[48px] items-center justify-center shadow-sm ${isShort ? 'hidden md:flex' : ''}`}>
                  <View className="w-16 h-16 md:w-24 md:h-24 bg-indigo-50 rounded-full items-center justify-center mb-6 border border-indigo-100">
                      <BrainCircuit size={isTablet ? 48 : 32} stroke="#4F46E5" />
                  </View>
                  <Text className="text-slate-500 text-center font-inter leading-6 md:leading-8 text-sm md:text-lg px-4">Bootstrap your brainstorm by defining the core objective and your first seed idea.</Text>
                </View>

                {/* Input Group */}
                <View className={`${isDesktop ? 'flex-row space-x-10 items-end' : ''}`}>
                  <View className={`${isDesktop ? 'flex-1' : ''}`}>
                    <NeoInput 
                      label="Map Objective / Title"
                      placeholder="e.g. Q4 Strategy Audit"
                      icon={Layout}
                      value={title}
                      onChangeText={setTitle}
                      maxLength={40}
                    />
                  </View>

                  <View className={`${isDesktop ? 'flex-1' : ''}`}>
                    <NeoInput 
                      label="First Seed Idea"
                      placeholder="e.g. Market Expansion"
                      icon={Zap}
                      value={startNode}
                      onChangeText={setStartNode}
                      maxLength={30}
                    />
                  </View>
                </View>

                {/* Actions Section */}
                <View className="pt-6 md:pt-10">
                  <View className={`${isDesktop ? 'max-w-md mx-auto w-full' : 'w-full'}`}>
                    <GradientButton 
                      title="Initialize Neural Canvas"
                      onPress={handleCreate}
                      icon={<Rocket size={24} stroke="#FFFFFF" />}
                      className="shadow-2xl shadow-indigo-500/30"
                    />
                  </View>
                  <View className="flex-row items-center justify-center mt-12 space-x-4 opacity-30">
                    <View className="h-[1px] flex-1 bg-slate-300" />
                    <Text className="text-slate-400 font-inter text-[10px] uppercase tracking-[4px]">Neural Cloud Core</Text>
                    <View className="h-[1px] flex-1 bg-slate-300" />
                  </View>
                </View>
              </View>
            </MotiView>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Container>
  );
}
