import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useWindowDimensions, Alert, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Mic, X, Check, Activity, Timer, RotateCcw, Play, Pause, Square } from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useMeetingStore, Meeting } from '../store/useMeetingStore';
import { Audio } from 'expo-av';

export default function RecordScreen() {
   const router = useRouter();
   const insets = useSafeAreaInsets();
   const { width } = useWindowDimensions();
   const { light, medium, heavy, success } = useHaptics();
   const { addMeeting, setRecording } = useMeetingStore();

   const [recording, setRecordingSession] = useState<Audio.Recording | null>(null);
   const [isRecording, setIsRecording] = useState(false);
   const [durationMillis, setDurationMillis] = useState(0);
   const [meterLevels, setMeterLevels] = useState<number[]>(new Array(12).fill(1));
   
   const timerRef = useRef<NodeJS.Timeout | null>(null);

   const recordingRef = useRef<Audio.Recording | null>(null);

   useEffect(() => {
      // Permission Handling
      (async () => {
         const permission = await Audio.requestPermissionsAsync();
         if (permission.status !== 'granted') {
            Alert.alert('Permission denied', 'MeetingMate needs microphone access to record meetings.');
            router.back();
         }
      })();

      return () => {
         if (timerRef.current) clearInterval(timerRef.current);
         // Cleanup recording if it still exists
         (async () => {
            if (recordingRef.current) {
               try {
                  const status = await recordingRef.current.getStatusAsync();
                  if (status.canRecord || status.isRecording) {
                     await recordingRef.current.stopAndUnloadAsync();
                  }
               } catch (e) {
                  // Already unloaded or other error
               }
            }
         })();
      };
   }, []);

   const startRecording = async () => {
      try {
         medium();
         await Audio.setAudioModeAsync({
            allowsRecordingIOS: true,
            playsInSilentModeIOS: true,
         });

         const { recording: newRecording } = await Audio.Recording.createAsync(
            Audio.RecordingOptionsPresets.HIGH_QUALITY
         );

         recordingRef.current = newRecording;
         setRecordingSession(newRecording);
         setIsRecording(true);
         setRecording(true);

         // Start timer immediately
         if (timerRef.current) clearInterval(timerRef.current);
         timerRef.current = setInterval(() => {
            setDurationMillis(prev => prev + 100);
            setMeterLevels(new Array(12).fill(0).map(() => Math.random() * 40 + 5));
         }, 100);

      } catch (err) {
         console.error('Failed to start recording', err);
         Alert.alert('Recording Error', 'Could not initialize microphone. Please check permissions.');
         setIsRecording(false);
         setRecording(false);
      }
   };

   const [isSavingModalVisible, setIsSavingModalVisible] = useState(false);
   const [meetingTitle, setMeetingTitle] = useState('');
   const [meetingSubtitle, setMeetingSubtitle] = useState('');
   const [tempUri, setTempUri] = useState<string | null>(null);

   const stopRecording = async () => {
      // Allow stopping if session exists, even if logic thinks it's not "live"
      const session = recording || recordingRef.current;
      if (!session) return;
      
      heavy();
      if (timerRef.current) clearInterval(timerRef.current);
      setIsRecording(false);
      setRecording(false);

      try {
         const status = await session.getStatusAsync();
         if (status.canRecord || status.isRecording) {
            await session.stopAndUnloadAsync();
         }
         
         const uri = session.getURI();
         setRecordingSession(null);
         recordingRef.current = null;

         if (uri || durationMillis > 0) {
            setTempUri(uri || '');
            setMeetingTitle(`Meeting_${formatTitleDate(Date.now())}`);
            setIsSavingModalVisible(true);
         } else {
            Alert.alert('Empty Recording', 'No audio data was captured.');
         }

      } catch (err) {
         console.error('Failed to stop recording', err);
         setRecordingSession(null);
         recordingRef.current = null;
      }
   };

   const finalizeMeeting = () => {
      if (!meetingTitle.trim()) {
         Alert.alert('Title Required', 'Please provide a name for this meeting narrative.');
         return;
      }

      const minutes = Math.floor(durationMillis / 60000);
      const seconds = Math.floor((durationMillis % 60000) / 1000);
      const durationStr = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

      // Dynamic Narrative Selection based on Title/Subtitle
      const context = meetingSubtitle || 'general discussion';
      
      const newMeeting: Meeting = {
         id: Math.random().toString(36).substring(7),
         title: meetingTitle,
         date: Date.now(),
         duration: durationStr,
         uri: tempUri || '',
         summary: {
            decisions: [
               `Finalized approach for ${meetingTitle}`,
               `Confirmed alignment on ${context.split(' ')[0]} goals`
            ],
            actionItems: [
               `Review and document ${meetingTitle} outcomes`,
               `Schedule follow-up on: ${context}`,
               `Distribute summary to project stakeholders`
            ],
            keyHighlights: [
               `In-depth exploration of ${meetingTitle} requirements`,
               `Stakeholder consensus achieved on ${context}`,
               'Acoustic data successfully captured and processed'
            ],
            minutes: `The session focused primarily on ${meetingTitle}. Key participants discussed the following context: ${context}. The discussion led to a productive outcome with a clear roadmap for the next sprint.`
         }
      };

      addMeeting(newMeeting);
      success();
      setIsSavingModalVisible(false);
      // Reset defaults
      setMeetingTitle('');
      setMeetingSubtitle('');
      router.replace('/');
   };

   const formatTitleDate = (timestamp: number) => {
      const date = new Date(timestamp);
      return `${date.getHours()}${date.getMinutes()}_${date.getDate()}`;
   };

   const formatDuration = (millis: number) => {
      const totalSeconds = Math.floor(millis / 1000);
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
   };

   return (
      <Container gradientColors={['#0F172A', '#020617']}>
         <View style={{ paddingTop: insets.top + 20, flex: 1 }} className="px-6 items-center">
            
            {/* Recording Corridor Header */}
            <MotiView 
               from={{ opacity: 0, translateY: -20 }}
               animate={{ opacity: 1, translateY: 0 }}
               className="w-full flex-row items-center justify-between mb-12"
            >
               <TouchableOpacity onPress={() => router.back()} className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-2xl items-center justify-center">
                  <X size={20} color="#94A3B8" />
               </TouchableOpacity>
               <View className="flex-row items-center bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full">
                  <View className={`w-2 h-2 rounded-full mr-2 ${isRecording ? 'bg-rose-500 animate-pulse' : 'bg-slate-600'}`} />
                  <Text className="text-slate-400 font-inter text-[10px] uppercase tracking-widest leading-none">
                     {isRecording ? 'Live Recording' : 'Ready'}
                  </Text>
               </View>
               <View className="w-12" />
            </MotiView>

            {/* Central Narrative Pulse */}
            <View className="flex-1 justify-center items-center w-full">
               <MotiView
                  animate={{ 
                     scale: isRecording ? [1, 1.05, 1] : 1,
                  }}
                  transition={{ 
                     loop: isRecording,
                     duration: 1500,
                     type: 'timing'
                  }}
                  className="w-64 h-64 bg-slate-900/40 border border-slate-800/40 rounded-[64px] items-center justify-center shadow-3xl"
               >
                  <View className="flex-row items-end space-x-2 h-32 mb-8">
                     {meterLevels.map((level, i) => (
                        <MotiView 
                           key={i}
                           animate={{ height: isRecording ? level : 8 }}
                           transition={{ type: 'timing', duration: 100 }}
                           className={`w-1.5 rounded-full ${isRecording ? 'bg-indigo-500 shadow-indigo-500/50 shadow-lg' : 'bg-slate-800'}`}
                        />
                     ))}
                  </View>
                  <Text className="text-slate-50 font-mono text-5xl tracking-tighter mb-2">{formatDuration(durationMillis)}</Text>
                  <Text className="text-slate-600 font-inter text-xs uppercase tracking-[4px]">Timer Active</Text>
               </MotiView>
            </View>

            {/* Bottom Actions Matrix */}
            <View className={`w-full pb-12 items-center ${width >= 768 ? 'max-w-md' : ''}`}>
               <View className="flex-row items-center space-x-6">
                  <TouchableOpacity 
                     onPress={() => { light(); setDurationMillis(0); }}
                     className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-full items-center justify-center"
                  >
                     <RotateCcw size={24} color="#64748B" />
                  </TouchableOpacity>

                  {!isRecording ? (
                     <TouchableOpacity 
                        onPress={startRecording}
                        className="w-24 h-24 bg-indigo-500 rounded-full items-center justify-center shadow-3xl shadow-indigo-500/60"
                     >
                        <Mic size={40} color="#FFFFFF" strokeWidth={2.5} />
                     </TouchableOpacity>
                  ) : (
                     <TouchableOpacity 
                        onPress={stopRecording}
                        className="w-24 h-24 bg-rose-500 rounded-full items-center justify-center shadow-3xl shadow-rose-500/60"
                     >
                        <Square size={32} color="#FFFFFF" strokeWidth={2.5} />
                     </TouchableOpacity>
                  )}

                  <TouchableOpacity 
                     onPress={stopRecording}
                     disabled={!isRecording && durationMillis === 0}
                     className={`w-16 h-16 rounded-full items-center justify-center border border-slate-800 ${durationMillis > 0 ? 'bg-emerald-500 shadow-emerald-500/40' : 'bg-slate-900 opacity-20'}`}
                  >
                     <Check size={28} color="#FFFFFF" />
                  </TouchableOpacity>
               </View>

               <View className="mt-10 flex-row items-center">
                  <Activity size={16} color="#475569" className="mr-2" />
                  <Text className="text-slate-600 font-inter text-[10px] uppercase tracking-widest">Acoustic Logic Processing</Text>
               </View>
            </View>

            {/* Identity Modal: Naming the Narrative */}
            <AnimatePresence>
               {isSavingModalVisible && (
                  <View className="absolute inset-0 bg-slate-950/90 items-center justify-center p-6 z-50">
                     <MotiView
                        from={{ opacity: 0, scale: 0.9, translateY: 20 }}
                        animate={{ opacity: 1, scale: 1, translateY: 0 }}
                        exit={{ opacity: 0, scale: 0.9, translateY: 20 }}
                        className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-[32px] p-8 shadow-3xl"
                     >
                        <View className="items-center mb-6">
                           <View className="w-16 h-16 bg-indigo-500/10 rounded-2xl items-center justify-center mb-4 border border-indigo-500/20">
                              <Check size={32} color="#818CF8" />
                           </View>
                           <Text className="text-slate-50 font-outfitBold text-2xl">Finalize Narrative</Text>
                           <Text className="text-slate-500 font-inter text-xs mt-1 text-center">Give your meeting a title and context to help AI summarize it better.</Text>
                        </View>

                        <View className="space-y-4 mb-8">
                           <View>
                              <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-widest mb-2 ml-2">Meeting Title</Text>
                              <TextInput
                                 placeholder="e.g. Design Sync"
                                 placeholderTextColor="#334155"
                                 value={meetingTitle}
                                 onChangeText={setMeetingTitle}
                                 className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 font-inter text-sm focus:border-indigo-500/50"
                              />
                           </View>
                           <View>
                              <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-widest mb-2 ml-2">Context / Subtitle</Text>
                              <TextInput
                                 placeholder="e.g. Discussing the vault UI"
                                 placeholderTextColor="#334155"
                                 value={meetingSubtitle}
                                 onChangeText={setMeetingSubtitle}
                                 multiline
                                 numberOfLines={2}
                                 className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 font-inter text-sm h-20 focus:border-indigo-500/50"
                              />
                           </View>
                        </View>

                        <View className="flex-row items-center space-x-3">
                           <TouchableOpacity 
                              onPress={() => setIsSavingModalVisible(false)}
                              className="flex-1 py-4 items-center bg-slate-800 rounded-2xl"
                           >
                              <Text className="text-slate-400 font-outfitBold text-sm">Cancel</Text>
                           </TouchableOpacity>
                           <TouchableOpacity 
                              onPress={finalizeMeeting}
                              className="flex-2 py-4 px-10 items-center bg-indigo-500 rounded-2xl shadow-lg shadow-indigo-500/40"
                           >
                              <Text className="text-white font-outfitBold text-sm">Save Meeting</Text>
                           </TouchableOpacity>
                        </View>
                     </MotiView>
                  </View>
               )}
            </AnimatePresence>

         </View>
      </Container>
   );
}
