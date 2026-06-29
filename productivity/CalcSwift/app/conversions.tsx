import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Zap, Scale, Thermometer, Maximize, Database, ArrowRightLeft, ChevronDown } from 'lucide-react-native';
import { useUnitStore, UnitCategory, UNITS } from '../store/useUnitStore';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useHaptics } from '../hooks/useHaptics';

const categories: { label: UnitCategory, icon: any }[] = [
  { label: 'Length', icon: Maximize },
  { label: 'Weight', icon: Scale },
  { label: 'Temperature', icon: Thermometer },
  { label: 'Area', icon: Database },
  { label: 'Volume', icon: Zap },
];

export default function UnitConversion() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { light, medium } = useHaptics();
  const { width } = useWindowDimensions();
  const { category, setCategory, fromValue, setFromValue, fromUnitIndex, toUnitIndex, setUnits, calculateToValue } = useUnitStore();

  const currentUnits = UNITS[category];
  const toValue = useMemo(() => calculateToValue(), [fromValue, fromUnitIndex, toUnitIndex, category]);

  const onPadPress = (val: string) => {
    light();
    if (val === 'DEL') {
       setFromValue(fromValue.length > 1 ? fromValue.slice(0, -1) : '0');
    } else if (val === '.') {
       if (!fromValue.includes('.')) setFromValue(fromValue + '.');
    } else {
       setFromValue(fromValue === '0' ? val : fromValue + val);
    }
  };

  const handleSwap = () => {
    medium();
    setUnits(toUnitIndex, fromUnitIndex);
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
             <Text className="text-slate-50 font-outfitSemi text-2xl">Unit Conversion</Text>
             <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[4px] mt-1 opacity-60">Neural magnitude engine</Text>
           </View>
           <TouchableOpacity 
             onPress={handleSwap}
             className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-2xl items-center justify-center shadow-lg"
           >
             <ArrowRightLeft size={20} stroke="#38BDF8" />
           </TouchableOpacity>
        </View>

        {/* Category Tabs */}
        <View className="mb-8">
           <ScrollView 
             horizontal 
             showsHorizontalScrollIndicator={false} 
             className="flex-grow-0"
             contentContainerStyle={{ paddingRight: 40 }}
           >
              {categories.map((cat, idx) => (
                <TouchableOpacity 
                  key={idx}
                  onPress={() => setCategory(cat.label)}
                  className={`flex-row items-center px-6 py-4 rounded-[24px] mr-3 border 
                    ${category === cat.label ? 'bg-sky-500 border-sky-400 shadow-xl shadow-sky-500/20' : 'bg-slate-900 border-slate-800 shadow-sm'}`}
                >
                   <cat.icon size={18} stroke={category === cat.label ? '#FFFFFF' : '#94A3B8'} />
                   <Text className={`font-outfitSemi text-sm ml-2.5 ${category === cat.label ? 'text-white' : 'text-slate-400'}`}>{cat.label}</Text>
                </TouchableOpacity>
              ))}
           </ScrollView>
        </View>

        {/* Display Pane */}
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
          <View className="space-y-6">
            <MotiView 
              key={`${category}-from`}
              from={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring' }}
              className="bg-slate-900/80 p-8 rounded-[48px] border border-slate-800 shadow-2xl"
            >
               <View className="flex-row items-center justify-between mb-6">
                  <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">Base Value</Text>
                  <View className="px-4 py-1.5 bg-sky-500/10 rounded-full border border-sky-500/20">
                     <Text className="text-sky-400 font-mono text-[10px] font-bold">{currentUnits[fromUnitIndex].symbol}</Text>
                  </View>
               </View>
               
               <Text className="text-slate-50 font-outfitBold text-5xl mb-8 tracking-tighter" numberOfLines={1}>{fromValue}</Text>
               
               <View className="flex-row items-center flex-wrap gap-2.5">
                  {currentUnits.map((u, i) => (
                    <TouchableOpacity 
                      key={i}
                      onPress={() => setUnits(i, toUnitIndex)}
                      className={`px-5 py-3 rounded-2xl border ${fromUnitIndex === i ? 'bg-sky-500/20 border-sky-500/40' : 'bg-slate-800/40 border-transparent'}`}
                    >
                       <Text className={`text-xs font-outfitSemi ${fromUnitIndex === i ? 'text-sky-400' : 'text-slate-500'}`}>{u.label}</Text>
                    </TouchableOpacity>
                  ))}
               </View>
            </MotiView>

            <View className="items-center -my-2 z-10">
               <TouchableOpacity 
                 onPress={handleSwap}
                 className="w-14 h-14 bg-sky-500 rounded-full border-[4px] border-slate-950 items-center justify-center shadow-2xl shadow-sky-500/40"
               >
                  <ArrowRightLeft size={22} color="#FFFFFF" strokeWidth={3} />
               </TouchableOpacity>
            </View>

            <MotiView 
              key={`${category}-to`}
              from={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', delay: 100 }}
              className="bg-sky-600 p-8 rounded-[48px] shadow-2xl shadow-sky-600/30"
            >
               <View className="flex-row items-center justify-between mb-6">
                  <Text className="text-white/60 font-mono text-[10px] uppercase tracking-widest">Calculated Flux</Text>
                  <View className="px-4 py-1.5 bg-white/20 rounded-full border border-white/10">
                     <Text className="text-white font-mono text-[10px] font-bold">{currentUnits[toUnitIndex].symbol}</Text>
                  </View>
               </View>
               <Text className="text-white font-outfitBold text-5xl mb-8 tracking-tighter" numberOfLines={1}>{toValue}</Text>
               
               <View className="flex-row items-center flex-wrap gap-2.5">
                  {currentUnits.map((u, i) => (
                    <TouchableOpacity 
                      key={i}
                      onPress={() => setUnits(fromUnitIndex, i)}
                      className={`px-5 py-3 rounded-2xl border ${toUnitIndex === i ? 'bg-white border-white' : 'bg-transparent border-white/20'}`}
                    >
                       <Text className={`text-xs font-outfitSemi ${toUnitIndex === i ? 'text-sky-600' : 'text-white/70'}`}>{u.label}</Text>
                    </TouchableOpacity>
                  ))}
               </View>
            </MotiView>
          </View>
        </ScrollView>

        {/* Numpad */}
        <View style={{ paddingBottom: insets.bottom + 20 }} className="pt-4">
           <View className="space-y-3">
              {[ ['1','2','3'], ['4','5','6'], ['7','8','9'], ['.','0','DEL'] ].map((row, rid) => (
                <View key={rid} className="flex-row space-x-3">
                   {row.map((btn) => (
                     <TouchableOpacity 
                       key={btn}
                       onPress={() => onPadPress(btn)}
                       activeOpacity={0.7}
                       className={`flex-1 h-14 items-center justify-center rounded-[20px] shadow-sm 
                         ${btn === 'DEL' ? 'bg-slate-900/40' : 'bg-slate-900'} 
                         border border-slate-800`}
                     >
                        <Text className={`text-xl font-outfitSemi ${btn === 'DEL' ? 'text-rose-500' : 'text-slate-200'}`}>{btn}</Text>
                     </TouchableOpacity>
                   ))}
                </View>
              ))}
           </View>
        </View>
      </View>
    </Container>
  );
}
