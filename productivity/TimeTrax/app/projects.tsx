import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Plus, FolderKanban, Trash2, Clock, Palette, ChevronDown, Check, LayoutGrid, Target, Zap } from 'lucide-react-native';
import { useTimeStore, Project } from '../store/useTimeStore';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';

const COLORS = ['#0EA5E9', '#8B5CF6', '#10B981', '#F43F5E', '#F59E0B', '#6366F1', '#EC4899', '#14B8A6'];

export default function ProjectManagement() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { light, medium, heavy } = useHaptics();
  const { projects, addProject } = useTimeStore();
  
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  const isDesktop = width > 1024;
  const isTablet = width > 768 && width <= 1024;

  const handleAdd = () => {
    if (newName.trim()) {
      heavy();
      addProject(newName.trim(), selectedColor);
      setNewName('');
      setShowAdd(false);
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}h ${m}m`;
  };

  const topProject = [...projects].sort((a, b) => b.totalTime - a.totalTime)[0];

  return (
    <Container gradientColors={['#0F172A', '#020617']} useMaxWidth={true}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`${isDesktop ? 'px-20' : 'px-6'}`}>
          {/* Header Responsive & Shrink-Aware */}
          <View className={`flex-row items-center justify-between mb-10 ${isDesktop ? 'max-w-7xl mx-auto w-full' : ''} w-full`}>
             <TouchableOpacity 
               onPress={() => router.back()}
               className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-900 border border-slate-800 rounded-xl sm:rounded-2xl items-center justify-center shadow-lg hover:bg-slate-800 transition-all"
             >
               <ChevronLeft size={20} stroke="#F8FAFC" />
             </TouchableOpacity>
             <View className="items-center flex-shrink-1 px-2">
               <Text className="text-slate-50 font-outfitBold text-lg sm:text-2xl tracking-tighter text-center">Your Projects</Text>
               <Text className="text-slate-500 font-inter text-[8px] sm:text-[10px] uppercase tracking-[2px] sm:tracking-[4px] mt-1 text-center">Manage your work</Text>
             </View>
             <TouchableOpacity 
               onPress={() => { medium(); setShowAdd(!showAdd); }}
               className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl items-center justify-center border transition-all
                 ${showAdd ? 'bg-sky-500 border-sky-400 shadow-xl shadow-sky-500/30' : 'bg-slate-900 border-slate-800 hover:border-sky-500/40'}`}
             >
               <Plus size={20} stroke={showAdd ? "#FFFFFF" : "#38BDF8"} />
             </TouchableOpacity>
          </View>

          <View className={`${isDesktop ? 'flex-row space-x-12 flex-1 items-start' : 'flex-1'}`}>
             
             {/* Left Column: Form & Top Summary Card on Desktop */}
             <View className={`${isDesktop ? 'w-1/3' : ''}`}>
                {/* Simplified Add Form - Persistent on Desktop Side if showAdd is true, or inline */}
                <AnimatePresence>
                  {showAdd && (
                    <MotiView
                      from={{ opacity: 0, scale: 0.9, height: 0 }}
                      animate={{ opacity: 1, scale: 1, height: 320 }}
                      exit={{ opacity: 0, scale: 0.9, height: 0 }}
                      transition={{ type: 'spring' }}
                      className="mb-10 overflow-hidden"
                    >
                      <View className="bg-slate-900/80 p-8 rounded-[48px] border border-slate-800 shadow-2xl">
                         <View className="flex-row items-center mb-6">
                            <Target size={16} stroke="#38BDF8" className="mr-3" />
                            <Text className="text-slate-100 font-outfitSemi text-lg">Add New Project</Text>
                         </View>

                         <TextInput 
                           value={newName}
                           onChangeText={setNewName}
                           placeholder="Project Name"
                           placeholderTextColor="#475569"
                           className="bg-slate-950 border border-slate-800 rounded-3xl h-14 px-6 text-slate-100 font-outfitSemi mb-6 focus:border-sky-500/40 text-base"
                         />
                         
                         <View className="flex-row items-center justify-between">
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-grow-0">
                               {COLORS.map(c => (
                                 <TouchableOpacity 
                                   key={c}
                                   onPress={() => { light(); setSelectedColor(c); }}
                                   className={`w-8 h-8 rounded-full mr-2.5 items-center justify-center`}
                                   style={{ backgroundColor: c }}
                                 >
                                    {selectedColor === c && <Check size={16} stroke="#FFFFFF" strokeWidth={3} />}
                                 </TouchableOpacity>
                               ))}
                            </ScrollView>
                            <TouchableOpacity 
                              onPress={handleAdd}
                              className="bg-sky-500 px-6 h-12 rounded-2xl items-center justify-center shadow-lg shadow-sky-500/40"
                            >
                               <Text className="text-white font-outfitBold text-sm">Create</Text>
                            </TouchableOpacity>
                         </View>
                      </View>
                    </MotiView>
                  )}
                </AnimatePresence>

                {/* Most Tracked Highlight (Desktop Sidebar Component) */}
                {!isDesktop && !showAdd && topProject && (
                   <MotiView from={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-slate-900/60 p-6 rounded-[40px] border border-slate-800/40 mb-10 flex-row items-center justify-between">
                      <View className="flex-row items-center">
                         <View className="w-14 h-14 bg-sky-500/10 rounded-[20px] items-center justify-center mr-5 border border-sky-500/20">
                            <Zap size={28} stroke="#0EA5E9" fill="#0EA5E9" opacity={0.3} />
                         </View>
                         <View>
                            <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest mb-1">Most tracked project</Text>
                            <Text className="text-slate-50 font-outfitBold text-xl leading-6" numberOfLines={1}>{topProject.name}</Text>
                         </View>
                      </View>
                      <View className="items-end">
                         <Text className="text-slate-100 font-mono text-xs font-bold">{formatTime(topProject.totalTime)}</Text>
                         <Text className="text-slate-600 font-inter text-[10px] uppercase tracking-tighter">Hours</Text>
                      </View>
                   </MotiView>
                )}
                
                {isDesktop && topProject && (
                   <View className="bg-slate-900/40 p-8 rounded-[48px] border border-slate-800/60 border-dashed mb-10">
                      <Zap size={32} stroke="#38BDF8" className="mb-6" />
                      <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mb-2 font-bold">Leading Context</Text>
                      <Text className="text-slate-100 font-outfitBold text-3xl mb-4">{topProject.name}</Text>
                      <View className="bg-slate-950 px-6 py-4 rounded-3xl border border-slate-800 flex-row items-center justify-between">
                         <Text className="text-slate-400 font-inter text-xs">Total Tracked</Text>
                         <Text className="text-sky-400 font-mono font-bold text-lg">{formatTime(topProject.totalTime)}</Text>
                      </View>
                   </View>
                )}
             </View>

             {/* Right Column/Grid: All Projects */}
             <ScrollView showsVerticalScrollIndicator={false} className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
                <View className={`${isDesktop || isTablet ? 'flex-row flex-wrap justify-between' : 'space-y-4'}`}>
                   {projects.map((proj, index) => (
                     <MotiView 
                       key={proj.id}
                       from={{ opacity: 0, scale: 0.95 }}
                       animate={{ opacity: 1, scale: 1 }}
                       transition={{ delay: index * 50 }}
                       style={isDesktop || isTablet ? { width: '48.5%', marginBottom: 20 } : { width: '100%', marginBottom: 16 }}
                     >
                       <TouchableOpacity 
                         activeOpacity={0.8}
                         className={`bg-slate-900/40 p-1 rounded-[40px] border border-slate-800/60 flex-row items-center relative overflow-hidden transition-all hover:border-slate-700
                           ${isDesktop ? 'h-32' : 'h-24'}`}
                       >
                          <View style={{ backgroundColor: proj.color }} className="w-2.5 h-full rounded-l-full opacity-60" />
                          <View className="flex-1 flex-row items-center justify-between px-6">
                             <View className="flex-row items-center flex-1">
                                <View style={{ backgroundColor: proj.color }} className="w-12 h-12 rounded-2xl items-center justify-center mr-4 shadow-lg shadow-sky-500/10">
                                   <FolderKanban size={20} stroke="#FFFFFF" />
                                </View>
                                <View className="flex-1">
                                   <Text className={`text-slate-100 font-outfitBold leading-6 ${isDesktop ? 'text-2xl' : 'text-lg'}`} numberOfLines={1}>{proj.name}</Text>
                                   <View className="flex-row items-center mt-1">
                                      <Clock size={12} stroke="#64748B" className="mr-1.5" />
                                      <Text className="text-slate-500 font-mono text-[11px] font-bold uppercase tracking-widest">{formatTime(proj.totalTime)} Tracked</Text>
                                   </View>
                                </View>
                             </View>
                             <View className="bg-slate-950 px-3 py-1.5 rounded-full border border-slate-800">
                                <Text className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest">Active</Text>
                             </View>
                          </View>
                       </TouchableOpacity>
                     </MotiView>
                   ))}
                   
                   {projects.length === 0 && (
                     <View className="py-20 items-center justify-center bg-slate-900/30 rounded-[48px] border border-slate-800/40 border-dashed flex-1">
                        <FolderKanban size={48} stroke="#334155" className="mb-6" />
                        <Text className="text-slate-500 font-inter text-center px-10 leading-6 uppercase tracking-widest font-bold">
                           Your temporal domain is empty. Create a project to start tracking.
                        </Text>
                     </View>
                   )}
                </View>
             </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Container>
  );
}
