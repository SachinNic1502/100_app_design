import { View, Text, TouchableOpacity, ScrollView, FlatList, Share, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { ChevronLeft, Trash2, Calendar, FileText, Share2, CornerUpRight, Zap } from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useDraftStore, Draft } from '../store/useDraftStore';
import { format } from 'date-fns';

export default function DraftHistory() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const isTablet = width >= 768;
  const { light, medium, heavy, success } = useHaptics();
  const { drafts, deleteDraft } = useDraftStore();

  const shareDraft = async (draft: Draft) => {
    medium();
    try {
      await Share.share({
        message: `${draft.title}\n\n${draft.content}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = (id: string) => {
    heavy();
    deleteDraft(id);
  };

  const renderDraftItem = ({ item, index }: { item: Draft, index: number }) => (
    <MotiView
       from={{ opacity: 0, scale: 0.9, translateY: 20 }}
       animate={{ opacity: 1, scale: 1, translateY: 0 }}
       transition={{ type: 'timing', duration: 400, delay: index * 100 }}
       className="mb-6"
    >
       <TouchableOpacity 
          onPress={() => { light(); /* Future: Edit Draft */ }}
          className="bg-slate-900/40 border border-slate-800/60 rounded-[32px] p-8 shadow-xl overflow-hidden"
       >
          <View className="flex-row items-center justify-between mb-4">
             <View className="flex-row items-center">
                <View className="w-10 h-10 bg-indigo-500/10 rounded-full items-center justify-center mr-3 border border-indigo-500/20">
                   <FileText size={18} color="#818CF8" />
                </View>
                <View>
                   <Text className="text-slate-50 font-outfitBold text-lg leading-tight">{item.title}</Text>
                   <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-widest mt-1">
                      {format(item.createdAt, 'MMM dd, yyyy • HH:mm')}
                   </Text>
                </View>
             </View>
             
             <TouchableOpacity 
                onPress={() => handleDelete(item.id)}
                className="w-10 h-10 bg-rose-500/10 rounded-full items-center justify-center border border-rose-500/20"
             >
                <Trash2 size={16} color="#F43F5E" />
             </TouchableOpacity>
          </View>

          <Text className="text-slate-400 font-inter text-sm leading-relaxed mb-6" numberOfLines={3}>
             {item.content}
          </Text>

          <View className="flex-row items-center justify-between border-t border-slate-800/40 pt-6">
             <View className="flex-row items-center">
                <Zap size={14} color="#818CF8" className="mr-2" />
                <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-tighter">
                   {item.content.trim().split(/\s+/).length} Words Saved
                </Text>
             </View>

             <TouchableOpacity 
                onPress={() => shareDraft(item)}
                className="flex-row items-center bg-slate-950 px-5 py-2 rounded-full border border-slate-800"
             >
                <Share2 size={12} color="#94A3B8" className="mr-2" />
                <Text className="text-slate-400 font-outfitBold text-[10px] uppercase tracking-widest">Global Export</Text>
             </TouchableOpacity>
          </View>
       </TouchableOpacity>
    </MotiView>
  );

  return (
    <Container gradientColors={['#0F1728', '#020617']} useMaxWidth={true}>
      <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`self-center w-full px-6 ${isDesktop ? 'max-w-5xl px-20' : isTablet ? 'max-w-3xl px-12' : 'px-6'}`}>
        
        {/* History Header Bridge */}
        <View className="flex-row items-center justify-between mb-12">
           <TouchableOpacity 
             onPress={() => { light(); router.back(); }}
             className="w-16 h-16 bg-slate-950 border border-slate-800 rounded-[32px] items-center justify-center shadow-2xl"
           >
              <ChevronLeft size={32} color="#F8FAFC" />
           </TouchableOpacity>
           <View className="items-end">
              <Text className="text-slate-50 font-outfitBold text-4xl tracking-tighter">History</Text>
              <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[5px]">Archives Corridor</Text>
           </View>
        </View>

        {drafts.length === 0 ? (
          <View className="flex-1 items-center justify-center py-20 px-10">
             <View className="w-24 h-24 bg-slate-900 border border-slate-800 rounded-full items-center justify-center mb-8">
                <FileText size={40} color="#334155" />
             </View>
             <Text className="text-slate-50 font-outfitBold text-xl mb-3">No Drafts Chronicled</Text>
             <Text className="text-slate-500 font-inter text-center text-sm leading-relaxed">
                Your zen-writing journey begins with a single word. Start a new draft to see it archived here.
             </Text>
          </View>
        ) : (
          <FlatList
            data={drafts}
            keyExtractor={(item) => item.id}
            renderItem={renderDraftItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
          />
        )}

      </View>
    </Container>
  );
}
