import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, RefreshControl, useWindowDimensions, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { 
   Cloud, Calendar, Zap, TrendingUp, Globe, 
  Settings, Check, ChevronRight, RefreshCw, 
  Layers, Bell, BookOpen, Clock, Activity
} from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useDigestStore, DigestItem } from '../store/useDigestStore';
import { format } from 'date-fns';

export default function MorningBrief() {
   const router = useRouter();
   const insets = useSafeAreaInsets();
   const { width } = useWindowDimensions();
   const { light, medium, heavy, success } = useHaptics();
   const { items, isLoading, refreshDigest, markAsRead } = useDigestStore();

   const isDesktop = width >= 1024;
   const isTablet = width >= 768;

   const getIcon = (category: string) => {
      switch (category) {
         case 'Weather': return <Cloud size={18} color="#60A5FA" />;
         case 'Schedule': return <Calendar size={18} color="#F59E0B" />;
         case 'Tech': return <Zap size={18} color="#A78BFA" />;
         case 'Business': return <TrendingUp size={18} color="#10B981" />;
         default: return <Globe size={18} color="#94A3B8" />;
      }
   };

   const getCategoryColor = (category: string) => {
      switch (category) {
         case 'Weather': return 'blue';
         case 'Schedule': return 'amber';
         case 'Tech': return 'violet';
         case 'Business': return 'emerald';
         default: return 'slate';
      }
   };

   const SkeletonBrief = () => (
      <View className="mb-4 bg-slate-900/40 border border-slate-800/60 p-6 rounded-[32px] w-full">
         <View className="flex-row items-center mb-4">
            <MotiView 
               from={{ opacity: 0.3 }}
               animate={{ opacity: 0.6 }}
               transition={{ loop: true, duration: 1000, type: 'timing' }}
               className="w-10 h-10 bg-slate-800 rounded-xl mr-3" 
            />
            <View className="flex-1">
               <MotiView 
                  from={{ opacity: 0.3 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ loop: true, duration: 1000, delay: 200, type: 'timing' }}
                  className="h-2 w-20 bg-slate-800 rounded-full mb-2" 
               />
               <MotiView 
                  from={{ opacity: 0.3 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ loop: true, duration: 1000, delay: 400, type: 'timing' }}
                  className="h-4 w-40 bg-slate-800 rounded-full" 
               />
            </View>
         </View>
         <MotiView 
            from={{ opacity: 0.3 }}
            animate={{ opacity: 0.6 }}
            transition={{ loop: true, duration: 1000, delay: 600, type: 'timing' }}
            className="h-12 w-full bg-slate-800 rounded-2xl" 
         />
      </View>
   )

   const [selectedCategory, setSelectedCategory] = useState('All');
   const categories = ['All', 'Weather', 'Schedule', 'Tech', 'Business', 'World'];

   const filteredItems = selectedCategory === 'All' 
      ? items 
      : items.filter(item => item.category === selectedCategory);

   const renderCategoryPill = (category: string) => {
      const active = selectedCategory === category;
      return (
         <TouchableOpacity
            key={category}
            onPress={() => { light(); setSelectedCategory(category); }}
            className={`px-6 py-3 rounded-full mr-3 border ${active ? 'bg-indigo-500 border-indigo-400 shadow-lg shadow-indigo-500/20' : 'bg-slate-900 border-slate-800'}`}
         >
            <Text className={`font-inter text-[10px] uppercase font-bold tracking-widest ${active ? 'text-white' : 'text-slate-500'}`}>
               {category}
            </Text>
         </TouchableOpacity>
      );
   };

   const renderBriefItem = ({ item, index }: { item: DigestItem, index: number }) => (
      <MotiView
         from={{ opacity: 0, scale: 0.95, translateY: 15 }}
         animate={{ opacity: 1, scale: 1, translateY: 0 }}
         transition={{ delay: index * 100 }}
         className={`mb-4 px-2 ${isDesktop ? 'w-1/2' : 'w-full'}`}
      >
         <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => { light(); markAsRead(item.id); router.push(`/brief/${item.id}`); }}
            className={`bg-slate-900/60 border border-slate-800/80 p-6 rounded-[32px] shadow-xl overflow-hidden relative ${item.isRead ? 'opacity-60' : ''}`}
         >
            <View className="flex-row items-center justify-between mb-4">
               <View className="flex-row items-center">
                  <View className={`w-10 h-10 bg-${getCategoryColor(item.category)}-500/10 rounded-xl items-center justify-center mr-4 border border-${getCategoryColor(item.category)}-500/20`}>
                     {getIcon(item.category)}
                  </View>
                  <View className="flex-1">
                     <Text className="text-slate-500 font-inter text-[9px] uppercase tracking-widest">{item.category}</Text>
                     <Text className="text-slate-50 font-outfitBold text-lg tracking-tight truncate pr-4" numberOfLines={1}>{item.title}</Text>
                  </View>
               </View>
               {!item.isRead && (
                  <View className="w-2 h-2 rounded-full bg-indigo-500 shadow-indigo-500 shadow-lg" />
               )}
            </View>

            <Text className="text-slate-400 font-inter text-sm leading-relaxed mb-6" numberOfLines={2}>
               {item.summary}
            </Text>

            <View className="flex-row items-center justify-between pt-4 border-t border-slate-800/40">
               <View className="flex-row items-center">
                  <Clock size={14} color="#475569" className="mr-2" />
                  <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">{item.time}</Text>
               </View>
               <View className="flex-row items-center bg-slate-950 border border-slate-800/60 px-3 py-1.5 rounded-full">
                  <BookOpen size={12} color="#94A3B8" className="mr-2" />
                  <Text className="text-slate-400 font-inter text-[10px] font-bold">{item.readTime}</Text>
               </View>
            </View>
         </TouchableOpacity>
      </MotiView>
   );

   return (
      <Container gradientColors={['#020617', '#0F1728']} useMaxWidth={true} scrollable={true}>
         <View style={{ paddingTop: insets.top + 12, flex: 1 }} className={`self-center w-full px-4 sm:px-6 ${isDesktop ? 'max-w-6xl px-12' : isTablet ? 'max-w-4xl px-10' : ''}`}>
            
            {/* DailyDigest Identity Corridor */}
            <MotiView 
               from={{ opacity: 0, translateY: -20 }}
               animate={{ opacity: 1, translateY: 0 }}
               className="mb-8 w-full"
            >
               <View className="flex-row items-center justify-between">
                  <View>
                     <View className="flex-row items-center mb-1">
                        <Layers size={18} color="#818CF8" className="mr-2" />
                        <Text className="text-indigo-500/60 font-inter text-[10px] uppercase tracking-[4px]">Morning Brief</Text>
                     </View>
                     <Text className="text-slate-50 font-outfitBold text-4xl tracking-tighter">Good Morning</Text>
                     <MotiView
                        from={{ opacity: 0, translateX: -10 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ delay: 500 }}
                     >
                        <Text className="text-slate-500 font-inter text-xs mt-1">Ready to explore the signals for today?</Text>
                     </MotiView>
                  </View>
                  <TouchableOpacity 
                     onPress={() => { medium(); refreshDigest(); }}
                     className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-2xl items-center justify-center shadow-xl shadow-black/40"
                  >
                     <MotiView 
                        animate={{ rotate: isLoading ? '360deg' : '0deg' }}
                        transition={{ loop: isLoading, duration: 1000, type: 'timing' }}
                     >
                        <RefreshCw size={24} color="#FFFFFF" strokeWidth={2.5} />
                     </MotiView>
                  </TouchableOpacity>
               </View>
            </MotiView>

            {/* Category Filter Corridor */}
            <ScrollView 
               horizontal 
               showsHorizontalScrollIndicator={false} 
               className="mb-10 pb-2"
               contentContainerStyle={{ paddingHorizontal: 4 }}
            >
               {categories.map(renderCategoryPill)}
            </ScrollView>

            {/* Quick Status Bar */}
            <MotiView 
               from={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="h-16 bg-indigo-500 rounded-[28px] flex-row items-center px-6 mb-12 shadow-2xl shadow-indigo-500/40 relative overflow-hidden"
            >
               <Activity size={20} color="#FFFFFF" className="mr-4" />
               <View>
                  <Text className="text-white/60 font-inter text-[10px] uppercase tracking-widest leading-none">Global Pulse Index</Text>
                  <Text className="text-white font-outfitBold text-lg leading-tight">Stable & Forward Positive</Text>
               </View>
               <View className="absolute top-0 right-0 h-full w-24 bg-white/10 skew-x-[-20deg] translate-x-12" />
            </MotiView>

            {/* Morning Brief Grid */}
            <View>
               <View className="flex-row items-center justify-between mb-8 ml-2">
                  <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[6px]">Signal Archive</Text>
                  <Text className="text-indigo-400 font-mono text-[10px] uppercase tracking-widest">{filteredItems.length} Narrative Signals</Text>
               </View>
               
               {isLoading ? (
                  <View>
                     <SkeletonBrief />
                     <SkeletonBrief />
                     <SkeletonBrief />
                  </View>
               ) : (
                  <FlatList 
                     data={filteredItems}
                     renderItem={renderBriefItem}
                     keyExtractor={item => item.id}
                     numColumns={isDesktop ? 2 : 1}
                     key={isDesktop ? 'd2' : 'm1'}
                     scrollEnabled={false}
                     showsVerticalScrollIndicator={false}
                     contentContainerStyle={{ paddingBottom: 100 }}
                     ListEmptyComponent={
                        <View className="py-20 items-center justify-center">
                           <Text className="text-slate-600 font-inter text-sm italic">No signals found in this category.</Text>
                        </View>
                     }
                  />
               )}
            </View>

            {/* Floating Source Setup Trigger */}
            <MotiView 
               from={{ scale: 0, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="absolute bottom-10 right-6 sm:right-12"
            >
               <TouchableOpacity 
                  onPress={() => { heavy(); router.push('/sources'); }}
                  className="w-18 h-18 sm:w-20 sm:h-20 bg-slate-900 border border-slate-800 rounded-full items-center justify-center shadow-3xl shadow-black/50"
               >
                  <View className="w-10 h-10 bg-indigo-500/10 rounded-xl items-center justify-center">
                     <Settings size={28} color="#818CF8" />
                  </View>
               </TouchableOpacity>
            </MotiView>

            <View style={{ height: insets.bottom + 40 }} />
         </View>
      </Container>
   );
}
