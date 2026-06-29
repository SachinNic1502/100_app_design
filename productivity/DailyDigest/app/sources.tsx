import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, useWindowDimensions, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { 
   Mic, X, ChevronLeft, Zap, TrendingUp, Globe, 
  Settings, Clock, Bell, Monitor, Radio, Cpu
} from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';

interface SourceOption {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  enabled: boolean;
}

export default function SourceManager() {
   const router = useRouter();
   const insets = useSafeAreaInsets();
   const { width } = useWindowDimensions();
   const { light, medium, heavy, success } = useHaptics();

   const [sources, setSources] = useState<SourceOption[]>([
      { id: '1', name: 'Tech Radar', description: 'Latest breakthroughs and AI evolution.', icon: Cpu, color: 'violet', enabled: true },
      { id: '2', name: 'Global Finance', description: 'Market movements and economic shifts.', icon: TrendingUp, color: 'emerald', enabled: true },
      { id: '3', name: 'Science Daily', description: 'Cutting-edge research and space exploration.', icon: Radio, color: 'blue', enabled: false },
      { id: '4', name: 'World Brief', description: 'Curated international political summaries.', icon: Globe, color: 'slate', enabled: true },
      { id: '5', name: 'Design Pulse', description: 'Trends in UX, motion, and digital aesthetics.', icon: Monitor, color: 'rose', enabled: false },
   ]);

   const toggleSource = (id: string) => {
      medium();
      setSources(sources.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
   };

   const isDesktop = width >= 1024;
   const isTablet = width >= 768;

   return (
      <Container gradientColors={['#0F172A', '#020617']} scrollable={true}>
         <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`self-center w-full px-6 ${isDesktop ? 'max-w-4xl' : ''}`}>
            
            {/* Source Header Corridor */}
            <View className="flex-row items-center justify-between mb-10">
               <TouchableOpacity 
                  onPress={() => router.back()}
                  className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-2xl items-center justify-center"
               >
                  <ChevronLeft size={24} color="#94A3B8" />
               </TouchableOpacity>
               <Text className="text-slate-50 font-outfitBold text-2xl tracking-tight">Source Manager</Text>
               <View className="w-12" />
            </View>

            <MotiView
               from={{ opacity: 0, translateY: 20 }}
               animate={{ opacity: 1, translateY: 0 }}
               className="mb-8"
            >
               <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[4px] mb-2 ml-2">BRIEF CONFIGURATION</Text>
               <Text className="text-slate-200 font-inter text-sm leading-relaxed mb-8 px-2">
                  Select the signals you want to include in your morning brief. We aggregate high-fidelity data into narrative summaries every morning at 7:00 AM.
               </Text>

               <View className="space-y-4">
                  {sources.map((source, index) => (
                     <MotiView
                        key={source.id}
                        from={{ opacity: 0, translateX: -20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ delay: index * 50 }}
                        className="bg-slate-900/40 border border-slate-800/60 p-5 rounded-[32px] overflow-hidden"
                     >
                        <View className="flex-row items-center justify-between">
                           <View className="flex-row items-center flex-1">
                              <View className={`w-12 h-12 rounded-2xl items-center justify-center mr-4 bg-${source.color}-500/10 border border-${source.color}-500/20 shadow-lg shadow-${source.color}-500/20`}>
                                 <source.icon size={20} color={source.enabled ? '#818CF8' : '#475569'} />
                              </View>
                              <View className="flex-1">
                                 <Text className={`text-lg font-outfitBold leading-tight ${source.enabled ? 'text-slate-50' : 'text-slate-600'}`}>
                                    {source.name}
                                 </Text>
                                 <Text className="text-slate-500 font-inter text-xs mt-1" numberOfLines={1}>
                                    {source.description}
                                 </Text>
                              </View>
                           </View>
                           <Switch 
                              value={source.enabled}
                              onValueChange={() => toggleSource(source.id)}
                              trackColor={{ false: '#1E293B', true: '#6366F1' }}
                              thumbColor={source.enabled ? '#FFFFFF' : '#94A3B8'}
                           />
                        </View>
                     </MotiView>
                  ))}
               </View>

               {/* Time Preset Matrix */}
               <View className="mt-12 mb-20 bg-indigo-500/5 border border-indigo-500/10 p-6 rounded-[32px]">
                  <View className="flex-row items-center mb-6">
                     <Clock size={16} color="#818CF8" className="mr-3" />
                     <Text className="text-indigo-400 font-inter text-xs font-bold uppercase tracking-widest leading-none">Global Brief Times</Text>
                  </View>
                  <View className="flex-row flex-wrap gap-4">
                     {['05:00', '07:00', '09:00', '12:00'].map((time) => (
                        <TouchableOpacity 
                           key={time}
                           className={`px-6 py-3 rounded-2xl border ${time === '07:00' ? 'bg-indigo-500 border-indigo-400 shadow-xl shadow-indigo-500/30' : 'bg-slate-900 border-slate-800'}`}
                        >
                           <Text className={`font-mono text-sm font-bold ${time === '07:00' ? 'text-white' : 'text-slate-500'}`}>{time}</Text>
                        </TouchableOpacity>
                     ))}
                  </View>
               </View>
            </MotiView>

         </View>
      </Container>
   );
}
