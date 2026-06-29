import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, useWindowDimensions, Alert, Share } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { 
   Mic, X, ChevronLeft, Play, Pause, RotateCcw, 
  Share2, BrainCircuit, CheckCircle, Lightbulb, 
  FileText, Activity, Trash2, FastForward
} from 'lucide-react-native';
import { Container } from '../../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../../hooks/useHaptics';
import { useMeetingStore, Meeting } from '../../store/useMeetingStore';
import { Audio } from 'expo-av';
import { format } from 'date-fns';

const SummarySection = ({ title, items, icon: Icon, color }: any) => (
  <MotiView 
     from={{ opacity: 0, scale: 0.95 }}
     animate={{ opacity: 1, scale: 1 }}
     className="bg-slate-900/40 border border-slate-800/60 rounded-[32px] p-6 mb-6 shadow-xl"
  >
     <View className="flex-row items-center mb-4">
        <View className={`w-10 h-10 rounded-xl items-center justify-center mr-4 bg-${color === 'indigo' ? 'indigo-500/10' : color === 'emerald' ? 'emerald-500/10' : 'amber-500/10'} border border-${color === 'indigo' ? 'indigo-500/20' : color === 'emerald' ? 'emerald-500/20' : 'amber-500/20'}`}>
           <Icon size={20} color={color === 'indigo' ? '#818CF8' : color === 'emerald' ? '#10B981' : '#F59E0B'} />
        </View>
        <Text className="text-slate-50 font-outfitBold text-lg">{title}</Text>
     </View>
     <View className="space-y-3">
        {items.map((item: string, i: number) => (
           <View key={i} className="flex-row items-start">
              <View className={`w-1.5 h-1.5 rounded-full mt-2 mr-3 ${color === 'indigo' ? 'bg-indigo-500/40' : color === 'emerald' ? 'bg-emerald-500/40' : 'bg-amber-500/40'}`} />
              <Text className="flex-1 text-slate-400 font-inter text-sm leading-relaxed">{item}</Text>
           </View>
        ))}
     </View>
  </MotiView>
);

export default function SummaryScreen() {
   const { id } = useLocalSearchParams();
   const router = useRouter();
   const insets = useSafeAreaInsets();
   const { width } = useWindowDimensions();
   const { light, medium, heavy, success } = useHaptics();
   const { meetings, deleteMeeting } = useMeetingStore();

   const meeting = meetings.find(m => m.id === id);
   const [sound, setSound] = useState<Audio.Sound | null>(null);
   const [isPlaying, setIsPlaying] = useState(false);
   const [playbackProgress, setPlaybackProgress] = useState(0);

   useEffect(() => {
      return () => {
         if (sound) sound.unloadAsync();
      };
   }, [sound]);

   if (!meeting) return null;

   const handlePlayPause = async () => {
      medium();
      if (sound) {
         if (isPlaying) {
            await sound.pauseAsync();
            setIsPlaying(false);
         } else {
            await sound.playAsync();
            setIsPlaying(true);
         }
      } else if (meeting.uri) {
         try {
            const { sound: newSound } = await Audio.Sound.createAsync(
               { uri: meeting.uri },
               { shouldPlay: true },
               (status) => {
                  if (status.isLoaded) {
                     setPlaybackProgress(status.positionMillis / (status.durationMillis || 1));
                     if (status.didJustFinish) setIsPlaying(false);
                  }
               }
            );
            setSound(newSound);
            setIsPlaying(true);
         } catch (e) {
            console.error('Playback Error', e);
            Alert.alert('Playback Error', 'Could not play the recorded audio.');
         }
      } else {
         light();
         Alert.alert('Audio not found', 'No local audio was recorded for this meeting summary.');
      }
   };

   const deleteNarrative = () => {
      heavy();
      deleteMeeting(meeting.id);
      router.back();
   };

   const isDesktop = width >= 1024;
   const isTablet = width >= 768;

   return (
      <Container gradientColors={['#020617', '#0F1728']} scrollable={true}>
         <View style={{ paddingTop: insets.top + 12, flex: 1 }} className={`self-center w-full px-4 sm:px-6 ${isDesktop ? 'max-w-6xl px-12' : isTablet ? 'max-w-4xl px-10' : ''}`}>
            
            {/* Summary Corridor Header */}
            <View className="flex-row items-center justify-between mb-8">
               <TouchableOpacity 
                  onPress={() => router.back()}
                  className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-2xl items-center justify-center"
               >
                  <ChevronLeft size={24} color="#94A3B8" />
               </TouchableOpacity>
               <View className="flex-row space-x-3">
                  <TouchableOpacity onPress={deleteNarrative} className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-2xl items-center justify-center">
                     <Trash2 size={20} color="#F43F5E" />
                  </TouchableOpacity>
                  <TouchableOpacity className="w-12 h-12 bg-indigo-500 rounded-2xl items-center justify-center shadow-3xl shadow-indigo-500/40">
                     <Share2 size={20} color="#FFFFFF" />
                  </TouchableOpacity>
               </View>
            </View>

            {/* Narrative Identity Panel */}
            <MotiView 
               from={{ opacity: 0, translateY: 20 }}
               animate={{ opacity: 1, translateY: 0 }}
               className="mb-10 items-center sm:items-start"
            >
               <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[4px] mb-2">{format(meeting.date, 'MMMM dd, yyyy')}</Text>
               <Text className="text-slate-50 font-outfitBold text-4xl sm:text-5xl tracking-tighter mb-4 text-center sm:text-left">{meeting.title}</Text>
               
               <View className="flex-row items-center">
                  <View className="bg-slate-950 border border-slate-800 px-4 py-2 rounded-full flex-row items-center mr-4">
                     <Activity size={14} color="#818CF8" className="mr-2" />
                     <Text className="text-slate-400 font-mono text-xs">{meeting.duration}</Text>
                  </View>
                  <View className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full flex-row items-center">
                     <BrainCircuit size={14} color="#10B981" className="mr-2" />
                     <Text className="text-emerald-400 font-inter text-[10px] uppercase tracking-widest font-bold">AI Narrative Ready</Text>
                  </View>
               </View>
            </MotiView>

            {/* Acoustic Control Matrix */}
            <View className="bg-slate-900 border border-slate-800/80 p-6 rounded-[32px] mb-10 shadow-3xl overflow-hidden relative">
               <View className="absolute top-0 left-0 right-0 h-[3px] bg-slate-950">
                  <MotiView 
                     animate={{ width: `${playbackProgress * 100}%` }}
                     className="h-full bg-indigo-500 shadow-indigo-500 shadow-lg"
                  />
               </View>

               <View className="flex-row items-center justify-between">
                  <View>
                     <Text className="text-slate-50 font-outfitBold text-base">Acoustic Playback</Text>
                     <Text className="text-slate-600 font-inter text-[10px] uppercase tracking-[4px]">Local Record</Text>
                  </View>
                  <View className="flex-row items-center space-x-6">
                     <TouchableOpacity activeOpacity={0.6}>
                        <RotateCcw size={20} color="#475569" />
                     </TouchableOpacity>
                     
                     <TouchableOpacity 
                        onPress={handlePlayPause}
                        className="w-16 h-16 bg-indigo-500 rounded-full items-center justify-center shadow-2xl shadow-indigo-500/40"
                     >
                        {isPlaying ? <Pause size={28} color="#FFFFFF" fill="#FFFFFF" /> : <Play size={28} color="#FFFFFF" fill="#FFFFFF" className="ml-1" />}
                     </TouchableOpacity>

                     <TouchableOpacity activeOpacity={0.6}>
                        <FastForward size={20} color="#475569" />
                     </TouchableOpacity>
                  </View>
               </View>
            </View>

            {/* The Summary Corridor */}
            <View className={`flex-row flex-wrap ${isDesktop ? '-mx-3' : ''}`}>
               <View className={`${isDesktop ? 'w-1/2 px-3' : 'w-full'}`}>
                  <SummarySection 
                     title="Key Decisions" 
                     items={meeting.summary?.decisions || []} 
                     icon={BrainCircuit} 
                     color="indigo" 
                  />
               </View>
               <View className={`${isDesktop ? 'w-1/2 px-3' : 'w-full'}`}>
                  <SummarySection 
                     title="Action Items" 
                     items={meeting.summary?.actionItems || []} 
                     icon={CheckCircle} 
                     color="emerald" 
                  />
               </View>
               <View className="w-full px-3">
                  <SummarySection 
                     title="Narrative Minutes" 
                     items={[meeting.summary?.minutes || 'No detailed minutes captured.']} 
                     icon={FileText} 
                     color="amber" 
                  />
               </View>
            </View>

            <View style={{ height: insets.bottom + 40 }} />
         </View>
      </Container>
   );
}
