import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MotiView, AnimatePresence } from 'moti';
import { ChevronLeft, Check, Sparkles, ArrowRightCircle, Trash2, Edit3, Settings, PenTool, Layout, Terminal, Copy } from 'lucide-react-native';
import { usePromptMasterStore, Prompt } from '../../store/usePromptMasterStore';
import { GlassCard } from '../../components/ui/GlassCard';
import { NeoInput } from '../../components/ui/NeoInput';
import { GradientButton } from '../../components/ui/GradientButton';
import { Container } from '../../components/ui/Container';
import { useHaptics } from '../../hooks/useHaptics';
import { useClipboard } from '../../hooks/useClipboard';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PromptEditor() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { prompts, removePrompt } = usePromptMasterStore();
  const { light, medium, warning, success } = useHaptics();
  const { copy, isCopied } = useClipboard();

  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [variableValues, setVariableValues] = useState<Record<string, string>>({});

  useEffect(() => {
    const foundPrompt = prompts.find((p) => p.id === id);
    if (foundPrompt) {
      setPrompt(foundPrompt);
      const initialVars: Record<string, string> = {};
      foundPrompt.variables.forEach((v) => (initialVars[v] = ''));
      setVariableValues(initialVars);
    }
  }, [id, prompts]);

  const generateOutput = useMemo(() => {
    if (!prompt) return '';
    let output = prompt.content;
    Object.keys(variableValues).forEach((v) => {
      const val = variableValues[v] || `[${v.toUpperCase()}]`;
      output = output.split(`{{${v}}}`).join(val);
    });
    return output;
  }, [prompt, variableValues]);

  const handleCopy = useCallback(() => {
    copy(generateOutput, 'editor-copy');
  }, [copy, generateOutput]);

  const handleDelete = useCallback(() => {
    if (id) {
       warning();
       removePrompt(id as string);
       if (router.canGoBack()) {
         router.back();
       } else {
         router.replace('/');
       }
    }
  }, [id, removePrompt, router, warning]);

  const handleBack = useCallback(() => {
    light();
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }, [light, router]);

  if (!prompt) return <Container><View /></Container>;

  return (
    <Container gradientColors={['rgba(139, 92, 246, 0.15)', 'rgba(59, 130, 246, 0.05)', 'transparent']}>
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 }}
        className="flex-1"
      >
        <View 
          style={{ paddingTop: Math.max(insets.top, 24) + 20 }}
          className="px-8"
        >
          {/* Enhanced Navigation Bar */}
          <View className="flex-row items-center justify-between mb-10">
             <TouchableOpacity 
               onPress={handleBack}
               activeOpacity={0.7}
               className="w-12 h-12 bg-white/5 rounded-2xl items-center justify-center border border-white/10"
             >
               <ChevronLeft size={24} stroke="#FFFFFF" />
             </TouchableOpacity>
             
             <MotiView
               animate={{ opacity: [0.5, 1], scale: [0.98, 1] }}
               transition={{ loop: true, duration: 2000, type: 'timing' }}
               className="bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/20"
             >
               <Text className="text-blue-400 font-mono text-[9px] uppercase tracking-[2px]">Editor Active</Text>
             </MotiView>

             <TouchableOpacity className="w-12 h-12 bg-white/5 rounded-2xl items-center justify-center border border-white/10">
               <Settings size={22} stroke="#FFFFFF" />
             </TouchableOpacity>
          </View>

          {/* Header Title Section */}
          <View className="mb-10">
            <MotiView
               from={{ opacity: 0, translateX: -20 }}
               animate={{ opacity: 1, translateX: 0 }}
               transition={{ type: 'timing', duration: 600 }}
            >
              <Text className="text-white font-outfit text-4xl leading-[42px] tracking-tight">{prompt.title}</Text>
              <View className="flex-row items-center mt-3">
                <Layout size={12} stroke="#64748B" />
                <Text className="text-slate-500 font-inter text-xs ml-2">{prompt.category} / My Template</Text>
              </View>
            </MotiView>
          </View>

          {/* Interactive Output Console */}
          <GlassCard className="mb-10 shadow-2xl shadow-blue-500/10 overflow-hidden">
             <View className="bg-white/5 px-6 py-3 flex-row items-center justify-between border-b border-white/5">
                <View className="flex-row items-center">
                   <View className="w-2 h-2 rounded-full bg-rose-500 mr-2" />
                   <View className="w-2 h-2 rounded-full bg-amber-500 mr-2" />
                   <View className="w-2 h-2 rounded-full bg-emerald-500" />
                </View>
                <Text className="text-slate-500 font-mono text-[8px] uppercase tracking-widest">Preview</Text>
             </View>
             
             <View className="p-8">
               <View className="mb-10 min-h-[120px]">
                 <Text className="text-slate-200 font-inter text-xl leading-8">
                    {generateOutput}
                 </Text>
               </View>

               <GradientButton 
                 onPress={handleCopy}
                 title={isCopied('editor-copy') ? 'Saved to Clipboard' : 'Copy Final Result'}
                 variant={isCopied('editor-copy') ? 'success' : 'primary'}
                 icon={isCopied('editor-copy') ? <Check size={22} stroke="#FFFFFF" /> : <Copy size={22} stroke="#FFFFFF" />}
                 className="shadow-2xl shadow-blue-500/20"
               />
             </View>
          </GlassCard>

          {/* Input Schema Section */}
          <View className="px-2">
            <View className="flex-row items-center mb-8">
              <Sparkles size={18} stroke="#60A5FA" />
              <Text className="text-white font-outfit text-2xl tracking-tight ml-3">Fill in the fields</Text>
            </View>

            {prompt.variables.map((variable, idx) => (
              <MotiView
                key={variable}
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', delay: 300 + (idx * 100) }}
              >
                <NeoInput
                  label={`${variable.toUpperCase()}`}
                  placeholder={`Define ${variable.replace(/_/g, ' ')}...`}
                  icon={PenTool}
                  value={variableValues[variable]}
                  onChangeText={(val) => setVariableValues(prev => ({ ...prev, [variable]: val }))}
                />
              </MotiView>
            ))}
          </View>

          {/* Footer Controls */}
          <View className="mt-8 flex-row items-center justify-between px-2 pt-8 border-t border-white/5">
             <TouchableOpacity className="flex-row items-center opacity-40">
                <Edit3 size={14} stroke="#94A3B8" />
                <Text className="text-slate-500 font-mono text-[10px] ml-2 uppercase tracking-widest">Modify Template</Text>
             </TouchableOpacity>
             <TouchableOpacity 
               onPress={handleDelete}
               className="flex-row items-center opacity-60"
             >
                <Trash2 size={14} stroke="#EF4444" />
                <Text className="text-rose-500/80 font-mono text-[10px] ml-2 uppercase tracking-widest">Delete Prompt</Text>
             </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </Container>
  );
}
