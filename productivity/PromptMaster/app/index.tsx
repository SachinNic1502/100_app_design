import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, TouchableOpacity, FlatList, Dimensions, Share } from 'react-native';
import { useRouter } from 'expo-router';
import { MotiView, AnimatePresence } from 'moti';
import { Search, Zap, Star, Copy, Share2, Plus, Sparkles, Hash, Library, X } from 'lucide-react-native';
import { usePromptMasterStore, Prompt } from '../store/usePromptMasterStore';
import { GlassCard } from '../components/ui/GlassCard';
import { NeoInput } from '../components/ui/NeoInput';
import { Container } from '../components/ui/Container';
import { useHaptics } from '../hooks/useHaptics';
import { useClipboard } from '../hooks/useClipboard';
import { LinearGradient } from 'expo-linear-gradient';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PromptLibrary() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { prompts, toggleFavorite } = usePromptMasterStore();
  const { light, medium, warning } = useHaptics();
  const { copy } = useClipboard();
  
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => ['All', ...new Set(prompts.map(p => p.category))], [prompts]);

  const filteredPrompts = useMemo(() => 
    prompts.filter(p => 
      (activeCategory === 'All' || p.category === activeCategory) &&
      (p.title.toLowerCase().includes(search.toLowerCase()) || p.content.toLowerCase().includes(search.toLowerCase()))
    ), [prompts, search, activeCategory]
  );

  const handleQuickCopy = useCallback((prompt: Prompt) => {
    copy(prompt.content, prompt.id);
  }, [copy]);

  const handleShare = useCallback((content: string) => {
    medium();
    Share.share({ message: content });
  }, [medium]);

  const handleNavigate = useCallback((id: string) => {
    light();
    router.push({ pathname: '/editor/[id]', params: { id } });
  }, [light, router]);

  return (
    <Container>
      <View 
        style={{ paddingTop: Math.max(insets.top, 24) + 20 }}
        className="px-8 pb-4"
      >
        <View className="flex-row items-center justify-between mb-8">
           <View>
             <Text className="text-white font-outfit text-4xl tracking-tight leading-none">Library</Text>
             <View className="flex-row items-center mt-2">
                <View className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2" />
                <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest">
                  {prompts.length} Saved Prompts
                </Text>
             </View>
           </View>
           <TouchableOpacity 
             onPress={() => { medium(); router.push('/create'); }}
             activeOpacity={0.7}
             className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl items-center justify-center shadow-2xl"
           >
             <Plus size={24} stroke="#FFFFFF" />
           </TouchableOpacity>
        </View>

        {/* Search Input Box */}
        <View className="relative">
          <NeoInput 
             placeholder="Search prompts..."
             icon={Search}
             value={search}
             onChangeText={setSearch}
             className="mb-6"
          />
          {search.length > 0 && (
            <TouchableOpacity 
              onPress={() => { setSearch(''); light(); }}
              className="absolute right-5 top-4 p-1 rounded-full bg-white/5"
            >
              <X size={14} stroke="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>

        {/* Categories Tab Bar */}
        <FlatList 
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          className="max-h-12 mb-4"
          renderItem={({ item }) => (
            <TouchableOpacity 
              onPress={() => { setActiveCategory(item); light(); }}
              activeOpacity={0.8}
              className={`px-6 py-2.5 rounded-2xl mr-3 border-2 ${activeCategory === item ? 'bg-blue-600 border-blue-400' : 'bg-slate-900/50 border-white/5'}`}
            >
              <View className="flex-row items-center">
                 {activeCategory === item && <View className="w-1 h-1 rounded-full bg-white mr-2" />}
                 <Text className={`font-outfitSemi text-sm ${activeCategory === item ? 'text-white' : 'text-slate-500'}`}>
                    {item}
                 </Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Main List of Prompts */}
      <FlatList 
        data={filteredPrompts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 160 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <MotiView 
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="items-center justify-center pt-32"
          >
             <View className="w-24 h-24 bg-slate-900 rounded-[40px] items-center justify-center mb-6 border border-white/5 shadow-2xl">
                <Library size={40} stroke="#475569" strokeWidth={1.5} />
             </View>
             <Text className="text-white font-outfit text-xl mb-2">No Matching Patterns</Text>
             <Text className="text-slate-500 font-inter text-center px-10">
                Try refining your search or create a new prompt template using the + engine.
             </Text>
          </MotiView>
        }
        renderItem={({ item, index }) => (
          <GlassCard delay={index * 120} className="mb-5 shadow-2xl">
            <TouchableOpacity 
              onPress={() => handleNavigate(item.id)}
              activeOpacity={0.9}
            >
              <View className="p-7">
                <View className="flex-row items-center justify-between mb-6">
                  <View className="flex-row items-center flex-1">
                    <View className="w-12 h-12 bg-blue-600/10 rounded-2xl items-center justify-center mr-4 border border-blue-500/20">
                      <Zap size={20} stroke="#60A5FA" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-white font-outfitSemi text-xl leading-tight" numberOfLines={1}>{item.title}</Text>
                      <View className="flex-row items-center mt-1">
                         <Hash size={10} stroke="#94A3B8" />
                         <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest ml-1">{item.category}</Text>
                      </View>
                    </View>
                  </View>
                  <TouchableOpacity 
                    onPress={() => { toggleFavorite(item.id); warning(); }}
                    className="w-10 h-10 bg-white/5 rounded-xl items-center justify-center border border-white/5"
                  >
                    <Star size={18} fill={item.isFavorite ? "#FACC15" : "none"} stroke={item.isFavorite ? "#FACC15" : "#475569"} />
                  </TouchableOpacity>
                </View>

                <Text className="text-slate-400 font-inter text-md leading-6 mb-8" numberOfLines={2}>
                  {item.content}
                </Text>

                <View className="flex-row items-center justify-between pt-6 border-t border-white/5">
                  <View className="bg-slate-900 px-3 py-1.5 rounded-lg border border-white/5">
                     <Text className="text-blue-400 font-mono text-[9px] uppercase">{item.variables.length} Inputs</Text>
                  </View>
                  
                  <View className="flex-row space-x-3">
                    <TouchableOpacity 
                      onPress={() => handleQuickCopy(item)}
                      className="w-11 h-11 bg-white/5 rounded-2xl items-center justify-center border border-white/10"
                    >
                      <Copy size={18} stroke="#FFFFFF" />
                    </TouchableOpacity>
                    <TouchableOpacity 
                      className="w-11 h-11 bg-white/5 rounded-2xl items-center justify-center border border-white/10"
                      onPress={() => handleShare(item.content)}
                    >
                      <Share2 size={18} stroke="#FFFFFF" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </GlassCard>
        )}
      />

      <LinearGradient
        colors={['transparent', '#0F172A']}
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 180 }}
        pointerEvents="none"
      />

      <AnimatePresence>
        <MotiView
          from={{ opacity: 0, translateY: 40 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={{ position: 'absolute', bottom: 40, left: 0, right: 0, alignItems: 'center' }}
        >
          <View className="bg-slate-900 border border-white/10 px-8 py-4 rounded-[32px] flex-row items-center shadow-2xl">
            <LinearGradient
              colors={['#3B82F6', '#8B5CF6']}
              start={[0, 0]}
              end={[1, 1]}
              style={{ width: 10, height: 10, borderRadius: 5, marginRight: 15 }}
            />
            <Text className="text-slate-300 font-mono text-[10px] uppercase tracking-widest">All changes saved</Text>
            <Sparkles size={14} stroke="#FACC15" className="ml-4" />
          </View>
        </MotiView>
      </AnimatePresence>
    </Container>
  );
}
