import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, useWindowDimensions, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Play, Square, History, BarChart2, FolderKanban, Plus, Clock, LayoutDashboard, Calendar, Zap, MoreVertical, Wallet } from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useTimeStore } from '../store/useTimeStore';

export default function TimeTraxDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { light, medium, heavy } = useHaptics();
  const { activeEntry, projects, logs, startTimer, stopTimer } = useTimeStore();
  
  const [elapsedTime, setElapsedTime] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const isDesktop = width > 1024;
  const isTablet = width > 768 && width <= 1024;

  useEffect(() => {
    if (activeEntry && activeEntry.startTime) {
      const update = () => {
        setElapsedTime(Math.floor((Date.now() - activeEntry.startTime!) / 1000));
      };
      update();
      timerRef.current = setInterval(update, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setElapsedTime(0);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [activeEntry]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleToggleTimer = () => {
    if (activeEntry) {
      heavy();
      stopTimer();
    } else {
      medium();
      startTimer(selectedProjectId);
    }
  };

  const activeProject = projects.find(p => p.id === (activeEntry?.projectId || selectedProjectId));
  const totalWeeklyTime = logs.reduce((acc, log) => acc + log.duration, 0);

  return (
    <Container gradientColors={['#0F172A', '#020617']} useMaxWidth={true} className="bg-surface-950">
      <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`${isDesktop ? 'px-20' : 'px-6'}`}>
        
        {/* Simple English Header - Responsive & Shrink-Aware */}
        <View className={`flex-row items-center justify-between mb-10 ${isDesktop ? 'max-w-7xl mx-auto w-full' : ''} w-full`}>
           <View className="flex-row items-center flex-shrink-1">
              <View className="w-9 h-9 sm:w-10 sm:h-10 bg-sky-500 rounded-xl items-center justify-center mr-3 sm:mr-4 shadow-xl shadow-sky-500/20">
                 <Zap size={18} color="#FFFFFF" fill="#FFFFFF" />
              </View>
              <View className="hidden sm:flex">
                 <Text className="text-slate-50 font-outfitBold text-xl sm:text-2xl tracking-tighter">TimeTrax</Text>
                 <Text className="text-slate-500 font-inter text-[8px] sm:text-[10px] uppercase tracking-[2px] sm:tracking-[3px]">Track hours</Text>
              </View>
              {/* Ultra-mobile small text */}
              <View className="flex sm:hidden">
                 <Text className="text-slate-50 font-outfitBold text-lg tracking-tighter">TimeTrax</Text>
              </View>
           </View>
           
           <View className="flex-row items-center bg-slate-900/50 p-1 rounded-xl sm:rounded-2xl border border-slate-800 flex-shrink-0">
              <TouchableOpacity onPress={() => { light(); router.push('/reports'); }} className="w-8 h-8 sm:w-10 sm:h-10 items-center justify-center rounded-lg sm:rounded-xl">
                 <BarChart2 size={16} stroke="#94A3B8" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { light(); router.push('/projects'); }} className="w-8 h-8 sm:w-10 sm:h-10 items-center justify-center rounded-lg sm:rounded-xl">
                 <FolderKanban size={16} stroke="#94A3B8" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { light(); router.push('/invoices'); }} className="w-8 h-8 sm:w-10 sm:h-10 items-center justify-center rounded-lg sm:rounded-xl">
                 <Wallet size={16} stroke="#94A3B8" />
              </TouchableOpacity>
              <View className="w-[1px] h-3 sm:h-4 bg-slate-800 mx-0.5 sm:mx-1" />
              <TouchableOpacity onPress={() => { light(); router.push('/history'); }} className="w-8 h-8 sm:w-10 sm:h-10 items-center justify-center rounded-lg sm:rounded-xl bg-slate-800">
                 <History size={16} stroke="#38BDF8" />
              </TouchableOpacity>
           </View>
        </View>

        {/* Master Balanced Grid Layout */}
        <View className={`${isDesktop ? 'flex-row space-x-12 flex-1' : 'flex-1'}`}>
           
           {/* Left/Main Column: Timer & Controls */}
           <View className={`${isDesktop ? 'flex-1' : ''}`}>
              {/* Stats Bar */}
              <View className="flex-row space-x-4 mb-8">
                 <View className="flex-1 bg-slate-900/40 p-5 rounded-[28px] border border-slate-800/60">
                    <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest mb-1">Total this week</Text>
                    <Text className="text-slate-50 font-outfitBold text-xl">{Math.floor(totalWeeklyTime / 3600)}h {Math.floor((totalWeeklyTime % 3600) / 60)}m</Text>
                 </View>
                 <View className="flex-1 bg-slate-900/40 p-5 rounded-[28px] border border-slate-800/60">
                    <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest mb-1">Projects</Text>
                    <Text className="text-slate-50 font-outfitBold text-xl">{projects.length} Total</Text>
                 </View>
              </View>

              {/* Main Timer Card - Scales for Desktop */}
              <MotiView className={`bg-slate-900/80 p-8 rounded-[48px] border border-slate-800 shadow-2xl relative overflow-hidden mb-8 ${isDesktop ? 'aspect-video justify-center' : ''}`}>
                 <View className="absolute top-0 right-0 p-4 opacity-5">
                    <LayoutDashboard size={isDesktop ? 240 : 120} stroke="#38BDF8" />
                 </View>

                 <View className="items-center">
                    <View className="flex-row items-center mb-6 px-4 py-1.5 bg-sky-500/10 rounded-full border border-sky-500/20">
                       <Clock size={12} stroke="#38BDF8" className="mr-2" />
                       <Text className="text-sky-400 font-mono text-[10px] font-bold uppercase tracking-widest">
                          {activeEntry ? 'Timer is running' : 'Ready to start'}
                       </Text>
                    </View>

                    <Text 
                      style={{ fontSize: isDesktop ? 160 : 80 }}
                      className="text-slate-50 font-mono tracking-tightest mb-4 transition-all"
                    >
                       {formatTime(elapsedTime)}
                    </Text>

                    <View className="flex-row items-center space-x-3 mt-4">
                       <View style={{ backgroundColor: activeProject?.color || '#38BDF8' }} className="w-4 h-4 rounded-full shadow-lg shadow-sky-500/40" />
                       <Text className={`text-slate-300 font-outfitSemi ${isDesktop ? 'text-2xl' : 'text-lg'}`}>{activeProject?.name || 'No project'}</Text>
                    </View>
                 </View>

                 {activeEntry && (
                    <View className="h-2 w-full bg-slate-800 rounded-full mt-12 overflow-hidden">
                       <MotiView 
                         from={{ width: '0%' }}
                         animate={{ width: `${(elapsedTime % 60) * 1.66}%` }}
                         transition={{ type: 'timing', duration: 1000 }}
                         style={{ backgroundColor: activeProject?.color || '#38BDF8' }}
                         className="h-full rounded-full"
                       />
                    </View>
                 )}
              </MotiView>

              {/* Start/Stop Button - Inflow on Desktop, Floating on Mobile */}
              {isDesktop && (
                 <TouchableOpacity 
                   onPress={handleToggleTimer}
                   activeOpacity={0.9}
                   className={`h-24 rounded-[40px] flex-row items-center justify-center shadow-2xl transition-all
                     ${activeEntry ? 'bg-rose-500/10 border border-rose-500/30' : 'bg-sky-500 shadow-sky-500/40'}`}
                 >
                    {activeEntry ? (
                      <>
                        <View className="w-12 h-12 bg-rose-500 rounded-full items-center justify-center">
                          <Square size={20} color="#FFFFFF" fill="#FFFFFF" />
                        </View>
                        <Text className="text-rose-500 font-outfitBold text-2xl ml-6">Stop Timer</Text>
                      </>
                    ) : (
                      <>
                        <View className="w-12 h-12 bg-white/20 rounded-full items-center justify-center">
                          <Play size={20} color="#FFFFFF" fill="#FFFFFF" />
                        </View>
                        <Text className="text-white font-outfitBold text-2xl ml-6">Start Timer</Text>
                      </>
                    )}
                 </TouchableOpacity>
              )}
           </View>

           {/* Right Column: Project Selection (Scrollable) */}
           <View className={`${isDesktop ? 'w-1/3' : 'flex-1 mt-4'}`}>
              <View className="flex-row items-center justify-between mb-6">
                 <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">Your Projects</Text>
                 <TouchableOpacity onPress={() => router.push('/projects')} className="flex-row items-center bg-sky-500/10 px-3 py-1.5 rounded-full border border-sky-500/20">
                    <Plus size={12} stroke="#38BDF8" className="mr-1.5" />
                    <Text className="text-sky-400 font-outfitSemi text-[10px] uppercase">New</Text>
                 </TouchableOpacity>
              </View>

              <ScrollView 
                showsVerticalScrollIndicator={false} 
                contentContainerStyle={{ paddingBottom: isDesktop ? 40 : insets.bottom + 120 }}
                className={`${isDesktop ? 'max-h-[70vh]' : 'flex-1'}`}
              >
                 {projects.map((proj, idx) => (
                   <MotiView
                     key={proj.id}
                     from={{ opacity: 0, translateX: 20 }}
                     animate={{ opacity: 1, translateX: 0 }}
                     transition={{ delay: idx * 50 }}
                   >
                     <TouchableOpacity 
                       disabled={!!activeEntry}
                       onPress={() => { light(); setSelectedProjectId(proj.id); }}
                       className={`flex-row items-center justify-between p-6 mb-4 rounded-[32px] border transition-all
                         ${selectedProjectId === proj.id ? 'bg-slate-900 border-slate-700 shadow-xl' : 'bg-slate-900/30 border-slate-800/40'}
                         ${activeEntry && selectedProjectId !== proj.id ? 'opacity-30' : 'opacity-100'}`}
                     >
                        <View className="flex-row items-center flex-1">
                           <View style={{ backgroundColor: proj.color }} className="w-10 h-10 rounded-2xl items-center justify-center mr-4">
                              <FolderKanban size={18} stroke="#FFFFFF" />
                           </View>
                           <View className="flex-1">
                              <Text className="text-slate-100 font-outfitSemi text-base leading-5" numberOfLines={1}>{proj.name}</Text>
                              <Text className="text-slate-500 font-inter text-[10px] mt-1">{selectedProjectId === proj.id ? 'Selected' : 'Tap to select'}</Text>
                           </View>
                        </View>
                        <View className="items-end ml-4">
                           <Text className="text-slate-400 font-mono text-[11px] font-bold">{Math.floor(proj.totalTime / 3600)}h {Math.floor((proj.totalTime % 3600) / 60)}m</Text>
                        </View>
                     </TouchableOpacity>
                   </MotiView>
                 ))}
                 
                 {projects.length === 0 && (
                   <View className="py-20 items-center bg-slate-900/40 rounded-[40px] border border-slate-800/60 border-dashed">
                      <FolderKanban size={32} stroke="#334155" className="mb-4" />
                      <Text className="text-slate-500 font-inter text-xs text-center px-10">No projects yet. Click "New" to start.</Text>
                   </View>
                 )}
              </ScrollView>
           </View>
        </View>

        {/* Floating Button for Mobile Only */}
        {!isDesktop && (
          <MotiView 
            from={{ translateY: 100 }}
            animate={{ translateY: 0 }}
            className="absolute bottom-10 left-6 right-6"
          >
             <TouchableOpacity 
               onPress={handleToggleTimer}
               activeOpacity={0.9}
               className={`h-20 rounded-[32px] flex-row items-center justify-center shadow-2xl
                 ${activeEntry ? 'bg-rose-500/10 border border-rose-500/30 shadow-rose-500/20' : 'bg-sky-500 shadow-sky-500/40'}`}
             >
                {activeEntry ? (
                  <>
                    <View className="w-10 h-10 bg-rose-500 rounded-full items-center justify-center">
                      <Square size={18} color="#FFFFFF" fill="#FFFFFF" />
                    </View>
                    <Text className="text-rose-500 font-outfitBold text-lg ml-4">Stop Timer</Text>
                  </>
                ) : (
                  <>
                    <View className="w-10 h-10 bg-white/20 rounded-full items-center justify-center">
                      <Play size={18} color="#FFFFFF" fill="#FFFFFF" />
                    </View>
                    <Text className="text-white font-outfitBold text-lg ml-4">Start Timer</Text>
                  </>
                )}
             </TouchableOpacity>
          </MotiView>
        )}
      </View>
    </Container>
  );
}
