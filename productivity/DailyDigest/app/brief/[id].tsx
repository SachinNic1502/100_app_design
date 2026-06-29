import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, useWindowDimensions, Share } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { 
   ChevronLeft, Cloud, Calendar, Zap, TrendingUp, Globe, 
  Share2, Bookmark, CheckCircle, Clock, BookOpen, Layers
} from 'lucide-react-native';
import { Container } from '../../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../../hooks/useHaptics';
import { useDigestStore, DigestItem } from '../../store/useDigestStore';

export default function BriefDetail() {
   const { id } = useLocalSearchParams();
   const router = useRouter();
   const insets = useSafeAreaInsets();
   const { width } = useWindowDimensions();
   const { light, medium, success } = useHaptics();
   const { items, markAsRead } = useDigestStore();

   const item = items.find(i => i.id === id);
   const [isSaved, setIsSaved] = useState(false);

   if (!item) return null;

   const getIcon = (category: string) => {
      switch (category) {
         case 'Weather': return <Cloud size={24} color="#60A5FA" />;
         case 'Schedule': return <Calendar size={24} color="#F59E0B" />;
         case 'Tech': return <Zap size={24} color="#A78BFA" />;
         case 'Business': return <TrendingUp size={24} color="#10B981" />;
         default: return <Globe size={24} color="#94A3B8" />;
      }
   };

   const getCategoryColor = (category: string) => {
      switch (category) {
         case 'Weather': return 'blue';
         case 'Schedule': return 'amber';
         case 'Tech': return 'violet';
         case 'Business': return 'emerald';
         default: return 'slate';
      }
   };

   const handleShare = async () => {
      medium();
      try {
         await Share.share({
            message: `${item.title}: ${item.summary}`,
         });
      } catch (e) {}
   };

   const isDesktop = width >= 1024;
   const isTablet = width >= 768;

   return (
      <Container gradientColors={['#020617', '#0F1728']} scrollable={true}>
         <View style={{ paddingTop: insets.top + 12, flex: 1 }} className={`self-center w-full px-6 sm:px-10 ${isDesktop ? 'max-w-4xl px-12' : isTablet ? 'max-w-3xl px-10' : ''}`}>
            
            {/* Brief Corridor Header */}
            <View className="flex-row items-center justify-between mb-10">
               <TouchableOpacity 
                  onPress={() => router.back()}
                  className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-2xl items-center justify-center"
               >
                  <ChevronLeft size={24} color="#94A3B8" />
               </TouchableOpacity>
               <View className="flex-row space-x-3">
                  <TouchableOpacity 
                     onPress={() => { light(); setIsSaved(!isSaved); if(!isSaved) success(); }}
                     className={`w-12 h-12 border rounded-2xl items-center justify-center ${isSaved ? 'bg-amber-500 border-amber-400 shadow-lg shadow-amber-500/30' : 'bg-slate-900 border-slate-800'}`}
                  >
                     <Bookmark size={20} color={isSaved ? '#FFFFFF' : '#94A3B8'} fill={isSaved ? '#FFFFFF' : 'none'} />
                  </TouchableOpacity>
                  <TouchableOpacity 
                     onPress={handleShare}
                     className="w-12 h-12 bg-indigo-500 rounded-2xl items-center justify-center shadow-lg shadow-indigo-500/40"
                  >
                     <Share2 size={20} color="#FFFFFF" />
                  </TouchableOpacity>
               </View>
            </View>

            {/* Brief Narrative Detail Card */}
            <MotiView 
               from={{ opacity: 0, translateY: 30 }}
               animate={{ opacity: 1, translateY: 0 }}
               className="bg-slate-900/40 border border-slate-800/60 p-8 rounded-[40px] mb-8 shadow-3xl relative overflow-hidden"
            >
               <View className={`w-16 h-16 rounded-2xl items-center justify-center mb-10 bg-${getCategoryColor(item.category)}-500/10 border border-${getCategoryColor(item.category)}-500/20`}>
                  {getIcon(item.category)}
               </View>

               <View className="mb-10">
                  <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[6px] mb-3">{item.category}</Text>
                  <Text className="text-slate-50 font-outfitBold text-4xl sm:text-5xl tracking-tight leading-none">{item.title}</Text>
               </View>

               <View className="flex-row items-center space-x-6 mb-12">
                  <View className="flex-row items-center">
                     <Clock size={16} color="#818CF8" className="mr-2" />
                     <Text className="text-slate-400 font-mono text-xs uppercase tracking-widest">{item.time}</Text>
                  </View>
                  <View className="flex-row items-center">
                     <BookOpen size={16} color="#10B981" className="mr-2" />
                     <Text className="text-slate-400 font-inter text-xs font-bold">{item.readTime} reading</Text>
                  </View>
               </View>

               <View className="space-y-6">
                  <Text className="text-slate-300 font-inter text-lg leading-[1.8] font-light">
                     {item.summary}
                  </Text>
                  <Text className="text-slate-400 font-inter text-sm leading-relaxed">
                     The narrative context of this brief is generated based on real-time signal aggregation from your configured sources. DailyDigest ensures you stay informed without the noise of traditional news feeds.
                  </Text>
               </View>

               <View className="mt-12 pt-8 border-t border-slate-800/40 flex-row items-center justify-between">
                  <View className="flex-row items-center">
                     <CheckCircle size={16} color="#10B981" className="mr-2" />
                     <Text className="text-emerald-400 font-inter text-[9px] uppercase tracking-widest font-bold">Verified Signal</Text>
                  </View>
                  <TouchableOpacity className="flex-row items-center">
                     <Layers size={14} color="#818CF8" className="mr-2" />
                     <Text className="text-indigo-400 font-inter text-[10px] uppercase tracking-widest font-bold">Deep Dive Summary</Text>
                  </TouchableOpacity>
               </View>

               {/* Ambient Accent Overlay */}
               <View className={`absolute top-0 right-0 h-48 w-48 opacity-5 rounded-full translate-x-12 translate-y-[-24px] bg-${getCategoryColor(item.category)}-500`} />
            </MotiView>

            <View style={{ height: insets.bottom + 40 }} />
         </View>
      </Container>
   );
}
