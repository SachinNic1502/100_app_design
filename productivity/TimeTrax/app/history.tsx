import { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, FlatList, useWindowDimensions, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Trash2, Clock, Calendar, ArrowRight, Filter, Timer, Search, TrendingUp, MoreVertical } from 'lucide-react-native';
import { useTimeStore } from '../store/useTimeStore';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';

export default function TimeHistory() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { light, heavy } = useHaptics();
  const { logs, projects, deleteLog, clearAll } = useTimeStore();
  
  const [filterProjectId, setFilterProjectId] = useState<string | null>(null);
  const isDesktop = width > 1024;

  const filteredLogs = useMemo(() => {
    if (!filterProjectId) return logs;
    return logs.filter(l => l.projectId === filterProjectId);
  }, [logs, filterProjectId]);

  const groupLogsByDate = (logData: typeof logs) => {
    const groups: { [key: string]: typeof logs } = {};
    logData.forEach(log => {
      const dateKey = new Date(log.createdAt).toDateString();
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(log);
    });
    return Object.entries(groups).sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime());
  };

  const logGroups = useMemo(() => groupLogsByDate(filteredLogs), [filteredLogs]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h > 0 ? h + 'h ' : ''}${m}m`;
  };

  const formatDateLabel = (dateStr: string) => {
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (dateStr === today) return 'Today';
    if (dateStr === yesterday) return 'Yesterday';
    return new Date(dateStr).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const totalTrackedTime = logs.reduce((acc, l) => acc + l.duration, 0);

  return (
    <Container gradientColors={['#0F172A', '#020617']} useMaxWidth={true}>
      <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`${isDesktop ? 'px-20' : 'px-6'}`}>
        
        {/* Header Responsive & Shrink-Aware */}
        <View className="flex-row items-center justify-between mb-8">
           <TouchableOpacity 
             onPress={() => router.back()}
             className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-900 border border-slate-800 rounded-xl sm:rounded-2xl items-center justify-center shadow-lg hover:bg-slate-800 transition-colors"
           >
             <ChevronLeft size={20} stroke="#F8FAFC" />
           </TouchableOpacity>
           <View className="items-center flex-shrink-1 px-2">
             <Text className="text-slate-50 font-outfitBold text-lg sm:text-2xl tracking-tighter text-center">History</Text>
             <Text className="text-slate-500 font-inter text-[8px] sm:text-[10px] uppercase tracking-[2px] sm:tracking-[4px] mt-1 text-center">All tracked time</Text>
           </View>
           <TouchableOpacity 
             onPress={() => { heavy(); clearAll(); }}
             disabled={logs.length === 0}
             className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl items-center justify-center border transition-all
               ${logs.length > 0 ? 'bg-rose-500/10 border-rose-500/20 hover:bg-rose-500/20' : 'bg-slate-900/50 border-slate-800'}`}
           >
             <Trash2 size={18} stroke={logs.length > 0 ? "#F43F5E" : "#475569"} />
           </TouchableOpacity>
        </View>

        <View className={`${isDesktop ? 'flex-row space-x-12 flex-1' : 'flex-1'}`}>
           
           {/* Sidebar on Desktop - Stats & Summary */}
           <View className={`${isDesktop ? 'w-1/4' : ''}`}>
              {!filterProjectId && logs.length > 0 && (
                 <MotiView 
                   from={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className={`bg-sky-500/10 p-8 rounded-[40px] border border-sky-500/20 mb-8 flex-row items-center justify-between ${isDesktop ? 'flex-col items-start justify-start h-auto' : ''}`}
                 >
                    <View>
                       <Text className="text-sky-400 font-mono text-[9px] uppercase tracking-widest mb-1.5 font-bold">Total Time Saved</Text>
                       <Text className={`text-slate-100 font-outfitBold ${isDesktop ? 'text-4xl' : 'text-2xl'}`}>
                          {formatTime(totalTrackedTime)} Total
                       </Text>
                    </View>
                    <View className={`w-14 h-14 bg-sky-500 rounded-[20px] items-center justify-center shadow-2xl shadow-sky-500/30 ${isDesktop ? 'mt-8' : ''}`}>
                       <TrendingUp size={28} stroke="#FFFFFF" />
                    </View>
                 </MotiView>
              )}

              {/* Responsive Project Filters Panel (Vertical on Desktop, Horizontal on Mobile) */}
              <View className="mb-8">
                <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mb-4 px-2">Project Filter</Text>
                <ScrollView 
                  horizontal={!isDesktop} 
                  showsHorizontalScrollIndicator={false} 
                  className={`${isDesktop ? '' : 'flex-grow-0'}`}
                  contentContainerStyle={isDesktop ? { flexDirection: 'column', gap: 10 } : {}}
                >
                   <TouchableOpacity 
                     onPress={() => { light(); setFilterProjectId(null); }}
                     className={`px-6 h-12 rounded-2xl items-center justify-center border transition-all
                       ${filterProjectId === null ? 'bg-slate-50 border-slate-50' : 'bg-slate-900 border-slate-800 hover:bg-slate-800'} 
                       ${isDesktop ? 'w-full mb-3' : 'mr-3'}`}
                   >
                      <Text className={`font-outfitSemi text-xs ${filterProjectId === null ? 'text-slate-950' : 'text-slate-400'}`}>All Projects</Text>
                   </TouchableOpacity>
                   {projects.map((p) => (
                     <TouchableOpacity 
                       key={p.id}
                       onPress={() => { light(); setFilterProjectId(p.id); }}
                       className={`px-6 h-12 rounded-2xl items-center justify-center border transition-all
                         ${filterProjectId === p.id ? 'bg-slate-900 border-slate-700' : 'bg-slate-900/40 border-slate-800/60 hover:bg-slate-900/60'} 
                         ${isDesktop ? 'w-full mb-3' : 'mr-3'}`}
                     >
                        <View className="flex-row items-center">
                           <View style={{ backgroundColor: p.color }} className="w-2.5 h-2.5 rounded-full mr-2.5 shadow-sm" />
                           <Text className={`font-outfitSemi text-xs ${filterProjectId === p.id ? 'text-slate-50' : 'text-slate-500'}`}>{p.name}</Text>
                        </View>
                     </TouchableOpacity>
                   ))}
                </ScrollView>
              </View>
           </View>

           {/* Main Column: History List */}
           <ScrollView showsVerticalScrollIndicator={false} className="flex-1" contentContainerStyle={{ paddingBottom: 60 }}>
              <AnimatePresence>
                 {logGroups.map(([dateKey, groupLogs], groupIdx) => (
                   <View key={dateKey} className="mb-10">
                      <View className="flex-row items-center mb-6 px-2">
                         <Text className="text-slate-100 font-outfitBold text-xl">{formatDateLabel(dateKey)}</Text>
                         <View className="h-[1px] flex-1 bg-slate-800/40 ml-4" />
                      </View>

                      {/* Adaptive Log Grid on Desktop (2-Column if wide enough) */}
                      <View className={`${isDesktop && groupLogs.length > 1 ? 'flex-row flex-wrap justify-between' : ''}`}>
                         {groupLogs.map((log, logIdx) => {
                            const project = projects.find(p => p.id === log.projectId);
                            return (
                              <MotiView
                                key={log.id}
                                from={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: (groupIdx * 100) + (logIdx * 50) }}
                                style={isDesktop && groupLogs.length > 1 ? { width: '48.5%' } : { width: '100%' }}
                                className="bg-slate-900/60 p-6 rounded-[36px] mb-4 border border-slate-800/40 hover:bg-slate-900 transition-all"
                              >
                                 <View className="flex-row items-center justify-between mb-4">
                                    <View className="flex-row items-center flex-1">
                                       <View 
                                         style={{ backgroundColor: project?.color || '#38BDF8' }} 
                                         className="w-10 h-10 rounded-2xl items-center justify-center mr-4"
                                       >
                                          <Clock size={18} stroke="#FFFFFF" />
                                       </View>
                                       <View className="flex-1">
                                          <Text className="text-slate-50 font-outfitSemi text-base leading-5" numberOfLines={1}>{log.projectName}</Text>
                                          <Text className="text-slate-500 font-mono text-[10px] mt-1">
                                             {new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                          </Text>
                                       </View>
                                    </View>
                                    <View className="items-end bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800">
                                       <Text className="text-slate-50 font-outfitBold text-lg">{formatTime(log.duration)}</Text>
                                    </View>
                                 </View>

                                 <View className="flex-row items-center justify-between mt-2 pt-4 border-t border-slate-800/40">
                                    <Text className="text-slate-600 font-inter text-[11px] font-bold uppercase tracking-widest">Time Entry</Text>
                                    <TouchableOpacity onPress={() => { heavy(); deleteLog(log.id); }} className="w-8 h-8 items-center justify-center hover:bg-rose-500/10 rounded-full transition-all">
                                       <Trash2 size={16} stroke="#F43F5E" opacity={0.6} />
                                    </TouchableOpacity>
                                 </View>
                              </MotiView>
                            );
                         })}
                      </View>
                   </View>
                 ))}
              </AnimatePresence>

              {logs.length === 0 && (
                <View className="items-center justify-center pt-20">
                   <View className="w-24 h-24 bg-slate-900 rounded-[32px] items-center justify-center mb-8 border border-slate-800">
                      <Clock size={40} stroke="#475569" strokeWidth={1.5} />
                   </View>
                   <Text className="text-slate-100 font-outfitSemi text-xl mb-3">No history yet</Text>
                   <Text className="text-slate-500 font-inter text-center px-10 text-sm leading-6">
                      Start the timer to see your saved history here.
                   </Text>
                </View>
              )}
           </ScrollView>
        </View>
      </View>
    </Container>
  );
}
