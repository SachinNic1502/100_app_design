import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Trash2, Clock, Calculator, ArrowRight } from 'lucide-react-native';
import { useCalcStore } from '../store/useCalcStore';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useHaptics } from '../hooks/useHaptics';

export default function HistoryPage() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { medium, heavy } = useHaptics();
  const { history, clearHistory } = useCalcStore();

  const handleClear = () => {
    heavy();
    clearHistory();
  };

  return (
    <Container gradientColors={['#0F172A', '#020617']} useMaxWidth={true}>
      <View style={{ paddingTop: insets.top + 20, flex: 1 }} className="px-6">
        {/* Header */}
        <View className="flex-row items-center justify-between mb-8">
           <TouchableOpacity 
             onPress={() => router.back()}
             className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-2xl items-center justify-center shadow-lg"
           >
             <ChevronLeft size={24} stroke="#F8FAFC" />
           </TouchableOpacity>
           <View className="items-center">
             <Text className="text-slate-50 font-outfitSemi text-2xl">Neural History</Text>
             <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[4px] mt-1 opacity-60">Persistent Logical Tape</Text>
           </View>
           <TouchableOpacity 
             onPress={handleClear}
             disabled={history.length === 0}
             className={`w-12 h-12 rounded-2xl items-center justify-center border 
               ${history.length > 0 ? 'bg-rose-500/10 border-rose-500/20' : 'bg-slate-900/50 border-slate-800'}`}
           >
             <Trash2 size={20} stroke={history.length > 0 ? "#F43F5E" : "#475569"} />
           </TouchableOpacity>
        </View>

        {/* History List */}
        <ScrollView 
          showsVerticalScrollIndicator={false} 
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 40 }}
        >
           {history.length > 0 ? (
             history.map((item, index) => (
               <MotiView
                 key={item.id}
                 from={{ opacity: 0, translateY: 20 }}
                 animate={{ opacity: 1, translateY: 0 }}
                 transition={{ delay: index * 50 }}
                 className="mb-4 bg-slate-900/60 p-6 rounded-[32px] border border-slate-800/50"
               >
                  <View className="flex-row items-center mb-4">
                     <View className="w-8 h-8 rounded-full bg-slate-800 items-center justify-center mr-3">
                        <Clock size={14} stroke="#94A3B8" />
                     </View>
                     <Text className="text-slate-500 font-mono text-xs tracking-widest uppercase">Calculation #{history.length - index}</Text>
                  </View>
                  
                  <View className="space-y-2">
                     <Text className="text-slate-400 font-mono text-xl tracking-tight text-right w-full" numberOfLines={1}>
                        {item.expression}
                     </Text>
                     <View className="flex-row items-center justify-end">
                        <ArrowRight size={18} stroke="#38BDF8" className="mr-3 opacity-60" />
                        <Text className="text-slate-50 font-outfitBold text-4xl tracking-tight text-right">
                           {item.result}
                        </Text>
                     </View>
                  </View>
               </MotiView>
             ))
           ) : (
             <MotiView 
               from={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="flex-1 items-center justify-center pt-20"
             >
                <View className="w-20 h-20 bg-slate-900 rounded-full items-center justify-center mb-6 border border-slate-800">
                   <Calculator size={32} stroke="#475569" />
                </View>
                <Text className="text-slate-300 font-outfitSemi text-xl mb-2">Neural Tape Clear</Text>
                <Text className="text-slate-500 font-inter text-center px-10 text-sm leading-6">
                   Your historical derivations will appear here. Start a calculation to populate the permanent logical record.
                </Text>
             </MotiView>
           )}
        </ScrollView>

        {/* Action Footer */}
        <View style={{ paddingBottom: insets.bottom + 20 }} className="pt-4">
           <TouchableOpacity 
             onPress={() => router.back()}
             className="bg-sky-500 h-16 rounded-[24px] flex-row items-center justify-center shadow-2xl shadow-sky-500/40"
           >
              <Text className="text-white font-outfitBold text-lg mr-2">Resume Calculating</Text>
              <ArrowRight size={20} color="#FFFFFF" strokeWidth={3} />
           </TouchableOpacity>
        </View>
      </View>
    </Container>
  );
}
