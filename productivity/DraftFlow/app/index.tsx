import { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView, Share, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { 
  ChevronLeft, Save, Trash2, Share2, Clock, Zap, Eye, 
  FileText, CornerUpRight, Type, Layers, Wind, Focus, 
  Sparkles, PenTool, Maximize2 
} from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useDraftStore } from '../store/useDraftStore';
import { Toast } from '../components/ui/Toast';

export default function ZenEditor() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { light, medium, heavy, success } = useHaptics();
  const { addDraft } = useDraftStore();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isZenMode, setIsZenMode] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    setWordCount(words);
  }, [content]);

  const handleTextChange = (text: string) => {
    // Typewriter effect: light haptic on every entry
    if (text.length > content.length) {
      light();
    }
    setContent(text);
  };

  const saveDraft = () => {
    if (!content.trim()) return;
    
    heavy();
    const newDraft = {
      id: Math.random().toString(36).substring(7),
      title: title || 'Untitled Draft',
      content,
      createdAt: Date.now(),
    };
    
    addDraft(newDraft);
    success();
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      router.push('/history');
    }, 1500);
  };

  const shareDraft = async () => {
    medium();
    try {
      const result = await Share.share({
        message: `${title}\n\n${content}`,
      });
      if (result.action === Share.sharedAction) {
        success();
      }
    } catch (error: any) {
      if (error.message !== 'Share canceled') {
        console.error(error);
      }
    }
  };

  const isDesktop = width >= 1024;
  const isTablet = width >= 768;

  return (
    <Container gradientColors={['#0F1728', '#020617']} useMaxWidth={true} overlay={<Toast visible={showToast} message="Draft Saved!" />}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`self-center w-full px-6 ${isDesktop ? 'max-w-5xl px-20' : isTablet ? 'max-w-3xl px-12' : 'px-6'}`}>
          
          {/* Zen Header Arch */}
          <AnimatePresence>
            {!isZenMode && (
              <MotiView 
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                exit={{ opacity: 0, translateY: -20 }}
                className="mb-10 w-full"
              >
                <View className="flex-row items-center justify-between w-full">
                  <View className="flex-row items-center">
                    <View className="w-12 h-12 bg-indigo-500 rounded-2xl items-center justify-center mr-4 shadow-2xl shadow-indigo-500/30">
                        <Wind size={24} color="#FFFFFF" strokeWidth={2.5} />
                    </View>
                    <View>
                        <Text className="text-slate-50 font-outfitBold text-3xl tracking-tighter">DraftFlow</Text>
                        <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[4px]">Zen Writing Mode</Text>
                    </View>
                  </View>

                  <TouchableOpacity 
                    onPress={() => { light(); router.push('/history'); }}
                    className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-3xl items-center justify-center shadow-2xl"
                  >
                    <Clock size={24} color="#94A3B8" />
                  </TouchableOpacity>
                </View>
              </MotiView>
            )}
          </AnimatePresence>

          {/* Minimalist Draft Deck */}
          <View className={`flex-1 bg-slate-900/30 rounded-[48px] sm:rounded-[64px] border border-slate-800/60 p-6 sm:p-16 shadow-3xl overflow-hidden relative ${isZenMode ? 'mx-0' : ''}`}>
             
             {/* Dynamic Metadata Bridge */}
             <MotiView 
                animate={{ opacity: isZenMode ? 0.3 : 1 }}
                className="mb-8 sm:mb-10 w-full"
             >
                <View className="flex-row items-center justify-between w-full">
                  <View className="flex-row items-center">
                    <View className="bg-indigo-500/10 px-4 sm:px-5 py-2 rounded-full border border-indigo-500/20 mr-4 flex-row items-center">
                        <Sparkles size={12} color="#818CF8" className="mr-2" />
                        <Text className="text-indigo-400 font-mono text-[9px] sm:text-[10px] uppercase font-bold tracking-[2px] sm:tracking-[3px]">{wordCount} Words</Text>
                    </View>
                  </View>

                  <TouchableOpacity 
                    onPress={() => { medium(); setIsZenMode(!isZenMode); }}
                    className={`flex-row items-center px-4 sm:px-6 h-10 sm:h-12 rounded-full border transition-all
                        ${isZenMode ? 'bg-indigo-500 border-indigo-400 shadow-2xl shadow-indigo-500/50' : 'bg-slate-950/70 border-slate-800'}`}
                  >
                    <Maximize2 size={14} color={isZenMode ? "#FFFFFF" : "#64748B"} className="mr-2 sm:mr-3" />
                    <Text className={`font-outfitBold text-[10px] sm:text-[12px] uppercase tracking-widest ${isZenMode ? 'text-white' : 'text-slate-500'}`}>
                        {isZenMode ? 'Exit Zen' : 'Zen Focus'}
                    </Text>
                  </TouchableOpacity>
                </View>
             </MotiView>

             {!isZenMode && (
                <MotiView from={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <TextInput 
                    placeholder="Enter Draft Title..."
                    placeholderTextColor="#1E293B"
                    value={title}
                    onChangeText={setTitle}
                    className="text-slate-50 font-outfitBold text-3xl sm:text-5xl mb-6 sm:mb-8 tracking-tighter"
                  />
                </MotiView>
             )}

             <TextInput 
               ref={inputRef}
               placeholder="Start typing your story..."
               placeholderTextColor="#1E293B"
               value={content}
               onChangeText={handleTextChange}
               multiline
               textAlignVertical="top"
               scrollEnabled={true}
               className={`flex-1 text-slate-200 font-jetbrains text-lg sm:text-2xl leading-relaxed sm:leading-loose ${isZenMode ? 'text-center px-4 sm:px-6 pt-10 sm:pt-16' : ''}`}
             />

             {/* Functional Zen Drawer */}
             <AnimatePresence>
                {!isZenMode && (
                  <MotiView 
                    from={{ opacity: 0, scale: 0.9, translateY: 40 }}
                    animate={{ opacity: 1, scale: 1, translateY: 0 }}
                    exit={{ opacity: 0, scale: 0.9, translateY: 40 }}
                    className="mt-6 sm:mt-10 w-full"
                  >
                    <View className={`flex-row items-center justify-center w-full ${isTablet ? 'space-x-8' : 'space-x-4'}`}>
                      <TouchableOpacity 
                          onPress={saveDraft}
                          className={`bg-indigo-500 rounded-[32px] sm:rounded-[40px] flex-row items-center justify-center shadow-3xl shadow-indigo-500/50
                            ${isTablet ? 'h-20 px-14' : 'h-16 flex-1'}`}
                      >
                          <Save size={isTablet ? 24 : 20} color="#FFFFFF" className="mr-3 sm:mr-4" />
                          <Text className={`text-white font-outfitBold tracking-tight ${isTablet ? 'text-xl' : 'text-lg'}`}>Save</Text>
                      </TouchableOpacity>

                      <TouchableOpacity 
                          onPress={shareDraft}
                          className={`bg-slate-950 border border-slate-800 rounded-[32px] sm:rounded-[40px] items-center justify-center shadow-xl
                            ${isTablet ? 'w-20 h-20' : 'w-16 h-16'}`}
                      >
                          <Share2 size={isTablet ? 28 : 22} color="#94A3B8" />
                      </TouchableOpacity>

                      <TouchableOpacity 
                          onPress={() => { heavy(); setTitle(''); setContent(''); }}
                          className={`bg-rose-500/10 border border-rose-500/20 rounded-[32px] sm:rounded-[40px] items-center justify-center shadow-xl
                            ${isTablet ? 'w-20 h-20' : 'w-16 h-16'}`}
                      >
                          <Trash2 size={isTablet ? 28 : 22} color="#F43F5E" />
                      </TouchableOpacity>
                    </View>
                  </MotiView>
                )}
             </AnimatePresence>

             {isZenMode && (
                <View className="absolute bottom-12 left-0 right-0 items-center">
                   <Text className="text-slate-600 font-mono text-[10px] uppercase tracking-[6px] opacity-50">Focus. Flow. Create.</Text>
                </View>
             )}
          </View>
          
          <View style={{ height: insets.bottom + 40 }} />
        </View>
      </KeyboardAvoidingView>
    </Container>
  );
}
