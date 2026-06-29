import { useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, BarChart2, TrendingUp, PieChart, Info, ArrowUpRight, Zap, Trophy, LayoutGrid, Calendar } from 'lucide-react-native';
import { useTimeStore } from '../store/useTimeStore';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useHaptics } from '../hooks/useHaptics';

export default function TimeReports() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { light } = useHaptics();
  const { projects, logs } = useTimeStore();

  const isDesktop = width > 1024;
  const isTablet = width > 768 && width <= 1024;

  const analytics = useMemo(() => {
    const total = projects.reduce((acc, p) => acc + p.totalTime, 0);
    const sorted = [...projects].sort((a, b) => b.totalTime - a.totalTime);
    return { total, sorted };
  }, [projects]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const getPercentage = (pTime: number) => {
    if (analytics.total === 0) return 0;
    return (pTime / analytics.total) * 100;
  };

  return (
    <Container gradientColors={['#0F172A', '#020617']} useMaxWidth={true}>
      <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`${isDesktop ? 'px-20' : 'px-6'}`}>
        
        {/* Header Responsive & Shrink-Aware */}
        <View className="flex-row items-center justify-between mb-10 w-full">
           <TouchableOpacity 
             onPress={() => router.back()}
             className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-900 border border-slate-800 rounded-xl sm:rounded-2xl items-center justify-center shadow-lg hover:bg-slate-800 transition-all"
           >
             <ChevronLeft size={20} stroke="#F8FAFC" />
           </TouchableOpacity>
           <View className="items-center flex-shrink-1 px-2">
             <Text className="text-slate-50 font-outfitBold text-lg sm:text-2xl tracking-tighter text-center">Time Charts</Text>
             <Text className="text-slate-500 font-inter text-[8px] sm:text-[10px] uppercase tracking-[2px] sm:tracking-[4px] mt-1 text-center">Where you spend time</Text>
           </View>
           <View className="w-10 h-10 sm:w-12 sm:h-12 items-center justify-center bg-sky-500/10 rounded-xl sm:rounded-2xl border border-sky-500/20">
             <TrendingUp size={18} stroke="#38BDF8" />
           </View>
        </View>

        <View className={`${isDesktop ? 'flex-row space-x-12 flex-1 items-start' : 'flex-1'}`}>
           
           {/* Sidebar: Achievement Summary on Desktop */}
           <View className={`${isDesktop ? 'w-1/3' : ''}`}>
              <MotiView 
                from={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`bg-slate-900 p-8 rounded-[48px] mb-10 border border-slate-800 shadow-2xl relative overflow-hidden ${isDesktop ? 'h-auto py-12' : ''}`}
              >
                 <View className="absolute top-0 right-0 p-6 opacity-10">
                    <Trophy size={100} stroke="#38BDF8" />
                 </View>
                 
                 <View className="mb-8">
                    <View className="flex-row items-center mb-2">
                       <Zap size={12} stroke="#38BDF8" className="mr-2" />
                       <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">Lifetime Total</Text>
                    </View>
                    <Text className={`text-slate-50 font-outfitBold tracking-tighter mb-1 ${isDesktop ? 'text-7xl' : 'text-6xl'}`}>
                       {formatTime(analytics.total)}
                    </Text>
                    <Text className="text-slate-400 font-inter text-sm font-medium">All time tracked in this app</Text>
                 </View>

                 <View className="flex-row items-center space-x-6">
                    <View className="bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800 flex-row items-center">
                       <Calendar size={14} stroke="#64748B" className="mr-2" />
                       <Text className="text-slate-500 font-mono text-[10px] font-bold uppercase tracking-widest">ALL TIME</Text>
                    </View>
                 </View>

                 {isDesktop && (
                   <MotiView 
                     from={{ opacity: 0, translateY: 20 }}
                     animate={{ opacity: 1, translateY: 0 }}
                     transition={{ delay: 500 }}
                     className="mt-12 p-8 bg-sky-500/5 border border-sky-500/10 rounded-[40px] shadow-sm"
                   >
                      <View className="flex-row items-center mb-4">
                         <TrendingUp size={18} stroke="#38BDF8" className="mr-3" />
                         <Text className="text-slate-100 font-outfitSemi text-lg">Quick Tip</Text>
                      </View>
                      <Text className="text-slate-400 font-inter text-sm leading-6">
                         You spent most of your time on <Text className="text-sky-400 font-bold">{analytics.sorted[0]?.name || 'nothing yet'}</Text>. 
                         Try to keep track of other work too, to see where all your time goes.
                      </Text>
                   </MotiView>
                 )}
              </MotiView>
           </View>

           {/* Main Column: Distribution Charts */}
           <ScrollView showsVerticalScrollIndicator={false} className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
              <View className="flex-row items-center mb-8 px-2">
                 <LayoutGrid size={18} stroke="#38BDF8" className="mr-3" />
                 <Text className="text-slate-100 font-outfitSemi text-lg">Time by Project</Text>
              </View>

              <View className={`${isDesktop || isTablet ? 'flex-row flex-wrap justify-between' : 'space-y-4'}`}>
                 {analytics.sorted.map((proj, index) => {
                    const percent = getPercentage(proj.totalTime);
                    return (
                      <MotiView 
                        key={proj.id} 
                        from={{ opacity: 0, translateX: -10 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ delay: index * 100 }}
                        style={isDesktop || isTablet ? { width: '48.5%', marginBottom: 20 } : { width: '100%', marginBottom: 16 }}
                        className="bg-slate-900/40 p-6 rounded-[40px] border border-slate-800/60 hover:bg-slate-900 transition-all"
                      >
                         <View className="flex-row items-center justify-between mb-4">
                            <View className="flex-row items-center flex-1">
                               <View 
                                 style={{ backgroundColor: proj.color }} 
                                 className="w-10 h-10 rounded-2xl items-center justify-center mr-4"
                               >
                                  <BarChart2 size={18} stroke="#FFFFFF" />
                               </View>
                               <View className="flex-1">
                                  <Text className="text-slate-50 font-outfitSemi text-base" numberOfLines={1}>{proj.name}</Text>
                                  <Text className="text-slate-500 font-mono text-[10px] mt-1 font-bold uppercase tracking-widest">{percent.toFixed(1)}% share</Text>
                               </View>
                            </View>
                            <Text className="text-slate-300 font-mono text-xs font-bold">{formatTime(proj.totalTime)}</Text>
                         </View>
                         
                         {/* Progress Bar */}
                         <View className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900/50">
                            <MotiView 
                              from={{ width: '0%' }}
                              animate={{ width: `${percent}%` }}
                              transition={{ type: 'spring', delay: index * 100 + 400 }}
                              style={{ backgroundColor: proj.color }}
                              className="h-full rounded-full shadow-lg"
                            />
                         </View>
                      </MotiView>
                    );
                 })}
                 
                 {analytics.sorted.length === 0 && (
                   <View className="py-20 items-center justify-center bg-slate-900/30 rounded-[48px] border border-slate-800/40 border-dashed flex-1">
                      <Info size={48} stroke="#1E293B" className="mb-6" />
                      <Text className="text-slate-500 font-inter text-center text-sm px-10 leading-6 uppercase tracking-widest font-bold">
                         No data yet. Start tracking to see charts.
                      </Text>
                   </View>
                 )}
              </View>

              {!isDesktop && (
                <MotiView from={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 p-8 bg-sky-500/5 border border-sky-500/10 rounded-[48px] shadow-sm">
                   <View className="flex-row items-center mb-4">
                      <TrendingUp size={18} stroke="#38BDF8" className="mr-3" />
                      <Text className="text-slate-100 font-outfitSemi text-lg">Quick Tip</Text>
                   </View>
                   <Text className="text-slate-400 font-inter text-sm leading-6">
                      You spent most of your time on <Text className="text-sky-400 font-bold">{analytics.sorted[0]?.name || 'nothing yet'}</Text>. 
                      Try to keep track of other work too, to see where all your time goes.
                   </Text>
                </MotiView>
              )}
           </ScrollView>
        </View>
      </View>
    </Container>
  );
}
