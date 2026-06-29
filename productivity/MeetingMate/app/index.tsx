import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, TextInput, useWindowDimensions, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { 
   Mic, Search, Plus, Trash2, ChevronRight, Filter, 
  Calendar, Clock, CheckCircle, BrainCircuit, Activity
} from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useMeetingStore, Meeting } from '../store/useMeetingStore';
import { format } from 'date-fns';

export default function MeetingDashboard() {
   const router = useRouter();
   const insets = useSafeAreaInsets();
   const { width } = useWindowDimensions();
   const { light, medium, heavy, success } = useHaptics();
   const { meetings, deleteMeeting, isRecording } = useMeetingStore();

   const [searchQuery, setSearchQuery] = useState('');
   
   const filteredMeetings = meetings.filter(m => 
      m.title.toLowerCase().includes(searchQuery.toLowerCase())
   );

   const isDesktop = width >= 1024;
   const isTablet = width >= 768;

   const renderMeetingItem = ({ item, index }: { item: Meeting, index: number }) => (
      <MotiView
         from={{ opacity: 0, scale: 0.95, translateY: 15 }}
         animate={{ opacity: 1, scale: 1, translateY: 0 }}
         transition={{ delay: index * 100 }}
         className={`mb-4 px-2 ${isDesktop ? 'w-1/3' : isTablet ? 'w-1/2' : 'w-full'}`}
      >
         <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push(`/summary/${item.id}`)}
            className="bg-slate-900 border border-slate-800/60 p-5 rounded-[32px] shadow-xl overflow-hidden relative group"
         >
            <View className="flex-row items-center justify-between mb-4">
               <View className="flex-row items-center">
                  <View className="w-10 h-10 bg-indigo-500/10 rounded-xl items-center justify-center mr-3 border border-indigo-500/20">
                     <Calendar size={18} color="#818CF8" />
                  </View>
                  <View>
                     <Text className="text-slate-500 font-inter text-[9px] uppercase tracking-widest">{format(item.date, 'MMM dd, yyyy')}</Text>
                     <Text className="text-slate-50 font-outfitBold text-lg tracking-tight truncate max-w-[150px]" numberOfLines={1}>{item.title}</Text>
                  </View>
               </View>
               <View className="bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-full flex-row items-center">
                  <Clock size={12} color="#94A3B8" className="mr-1.5" />
                  <Text className="text-slate-400 font-mono text-[10px]">{item.duration}</Text>
               </View>
            </View>

            {/* Narrative Preview Fragment */}
            {item.summary && (
               <View className="mb-4 space-y-2">
                  <View className="flex-row items-center bg-indigo-500/5 px-3 py-2 rounded-2xl border border-indigo-500/10">
                     <BrainCircuit size={14} color="#818CF8" className="mr-2" />
                     <Text className="text-indigo-400/80 font-inter text-[10px] truncate flex-1">{item.summary.keyHighlights[0] || 'Analyzing conversation...'}</Text>
                  </View>
                  <View className="flex-row items-center bg-emerald-500/5 px-3 py-2 rounded-2xl border border-emerald-500/10">
                     <CheckCircle size={14} color="#10B981" className="mr-2" />
                     <Text className="text-emerald-400/80 font-inter text-[10px] truncate flex-1">{item.summary.actionItems[0] || 'Pending actions...'}</Text>
                  </View>
               </View>
            )}

            <View className="flex-row items-center justify-between mt-2 pt-4 border-t border-slate-800/40">
               <View className="flex-row items-center">
                  <Activity size={14} color="#475569" className="mr-2" />
                  <Text className="text-slate-600 font-inter text-[10px]">Narrative Logged</Text>
               </View>
               <TouchableOpacity 
                  onPress={(e) => { e.stopPropagation(); heavy(); deleteMeeting(item.id); }}
                  className="w-8 h-8 items-center justify-center rounded-full bg-slate-950/20"
               >
                  <Trash2 size={14} color="#475569" />
               </TouchableOpacity>
            </View>

            {/* Gradient Edge Accents */}
            <View className="absolute top-0 right-0 bottom-0 w-1 bg-indigo-500/10" />
         </TouchableOpacity>
      </MotiView>
   );

   return (
      <Container gradientColors={['#020617', '#0F1728']} useMaxWidth={true}>
         <View style={{ paddingTop: insets.top + 12, flex: 1 }} className={`self-center w-full px-4 sm:px-6 ${isDesktop ? 'max-w-6xl px-12' : isTablet ? 'max-w-4xl px-10' : ''}`}>
            
            {/* MeetingMate Identity Corridor */}
            <MotiView 
               from={{ opacity: 0, translateY: -20 }}
               animate={{ opacity: 1, translateY: 0 }}
               className="mb-8 w-full"
            >
               <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                     <View className="w-12 h-12 bg-indigo-500 rounded-2xl items-center justify-center mr-4 shadow-2xl shadow-indigo-500/30">
                        <Mic size={24} color="#FFFFFF" strokeWidth={2.5} />
                     </View>
                     <View>
                        <Text className="text-slate-50 font-outfitBold text-3xl tracking-tighter">MeetingMate</Text>
                        <Text className="text-indigo-500/60 font-inter text-[10px] uppercase tracking-[4px]">AI Narrative Engine</Text>
                     </View>
                  </View>
                  <View className="flex-row space-x-3">
                     <TouchableOpacity className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-2xl items-center justify-center">
                        <Filter size={18} color="#94A3B8" />
                     </TouchableOpacity>
                  </View>
               </View>
            </MotiView>

            {/* Search Bridge */}
            <View className="h-14 bg-slate-950/50 border border-slate-800/60 rounded-3xl flex-row items-center px-6 mb-8 focus-within:border-indigo-500/40">
               <Search size={18} color="#475569" className="mr-3" />
               <TextInput 
                  placeholder="Search meetings or narratives..."
                  placeholderTextColor="#334155"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  className="flex-1 text-slate-200 font-inter text-sm"
               />
            </View>

            {/* Narrative Matrix Dashboard */}
            <FlatList 
               data={filteredMeetings}
               renderItem={renderMeetingItem}
               keyExtractor={item => item.id}
               numColumns={isDesktop ? 3 : isTablet ? 2 : 1}
               key={isDesktop ? 'd3' : isTablet ? 't2' : 'm1'}
               showsVerticalScrollIndicator={false}
               contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
               ListEmptyComponent={
                  <View className="items-center justify-center py-20 px-10">
                     <View className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-full items-center justify-center mb-6 opacity-20">
                        <Mic size={40} color="#FFFFFF" />
                     </View>
                     <Text className="text-slate-500 font-outfitBold text-lg">No Narratives Captured</Text>
                     <Text className="text-slate-600 font-inter text-xs mt-2 text-center">Start a meeting recording to capture decisions and AI-driven summaries.</Text>
                  </View>
               }
            />

            {/* Floating Recording Trigger */}
            <MotiView 
               from={{ scale: 0, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="absolute bottom-10 right-6 sm:right-12"
            >
               <TouchableOpacity 
                  onPress={() => { medium(); router.push('/record'); }}
                  className="w-18 h-18 sm:w-20 sm:h-20 bg-indigo-500 rounded-full items-center justify-center shadow-3xl shadow-indigo-500/50"
               >
                  <View className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-20 scale-150" />
                  <Mic size={32} color="#FFFFFF" strokeWidth={2} />
               </TouchableOpacity>
            </MotiView>

         </View>
      </Container>
   );
}
