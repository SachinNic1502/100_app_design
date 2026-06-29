import React, { useState } from 'react';
import { View, Text, TouchableOpacity, useWindowDimensions, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { History, LayoutGrid, Settings, Sparkles } from 'lucide-react-native';
import { useCalcStore } from '../store/useCalcStore';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';

const CalcButton = ({ 
  label, 
  onPress, 
  type = 'number', 
  active = false 
}: { 
  label: string | React.ReactNode, 
  onPress: () => void, 
  type?: 'number' | 'operator' | 'action',
  active?: boolean 
}) => {
  const { light, medium } = useHaptics();
  const isOperator = type === 'operator';
  const isAction = type === 'action';
  
  const handlePress = () => {
    if (isOperator || isAction) medium();
    else light();
    onPress();
  };

  return (
    <TouchableOpacity 
      onPress={handlePress}
      activeOpacity={0.6}
      style={{ flex: 1, aspectRatio: 1, margin: 8 }}
    >
      <View 
        className={`flex-1 rounded-[32px] items-center justify-center shadow-lg 
          ${isOperator ? (active ? 'bg-sky-500' : 'bg-sky-500/10') : 
            isAction ? 'bg-slate-800' : 'bg-slate-900'} 
          border border-slate-800/50`}
      >
        {typeof label === 'string' ? (
          <Text 
            className={`text-2xl font-outfitSemi
              ${isOperator ? (active ? 'text-white' : 'text-sky-400') : 
                isAction ? 'text-slate-100' : 'text-slate-200'}`}
          >
            {label}
          </Text>
        ) : label}
      </View>
    </TouchableOpacity>
  );
};

export default function CalculatorMain() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { display, expression, history, append, calculate, clear, deleteLast } = useCalcStore();
  
  const rows = [
    [
      { label: 'AC', type: 'action', onPress: clear },
      { label: 'DEL', type: 'action', onPress: deleteLast },
      { label: '%', type: 'operator', onPress: () => append('%') },
      { label: '÷', type: 'operator', onPress: () => append('÷') },
    ],
    [
      { label: '7', type: 'number', onPress: () => append('7') },
      { label: '8', type: 'number', onPress: () => append('8') },
      { label: '9', type: 'number', onPress: () => append('9') },
      { label: '×', type: 'operator', onPress: () => append('×') },
    ],
    [
      { label: '4', type: 'number', onPress: () => append('4') },
      { label: '5', type: 'number', onPress: () => append('5') },
      { label: '6', type: 'number', onPress: () => append('6') },
      { label: '-', type: 'operator', onPress: () => append('-') },
    ],
    [
      { label: '1', type: 'number', onPress: () => append('1') },
      { label: '2', type: 'number', onPress: () => append('2') },
      { label: '3', type: 'number', onPress: () => append('3') },
      { label: '+', type: 'operator', onPress: () => append('+') },
    ],
    [
      { label: '0', type: 'number', onPress: () => append('0') },
      { label: '.', type: 'number', onPress: () => append('.') },
      { label: '=', type: 'operator', active: true, onPress: calculate },
    ]
  ];

  return (
    <Container gradientColors={['#0F172A', '#020617']} useMaxWidth={true}>
      <View style={{ paddingTop: insets.top + 20, flex: 1 }} className="px-6">
        {/* Header Controls */}
        <View className="flex-row items-center justify-between mb-4">
           <TouchableOpacity 
             onPress={() => router.push('/history')}
             className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-2xl items-center justify-center shadow-2xl"
           >
             <History size={20} stroke="#94A3B8" />
           </TouchableOpacity>

           <View className="flex-row items-center bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800">
              <TouchableOpacity className="px-5 py-2.5 bg-slate-800 rounded-xl shadow-sm border border-slate-700">
                 <Text className="text-sky-400 font-outfitSemi text-sm">Scientific</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => router.push('/conversions')}
                className="px-5 py-2.5 rounded-xl ml-1"
              >
                 <Text className="text-slate-500 font-outfit text-sm">Units</Text>
              </TouchableOpacity>
           </View>

           <TouchableOpacity className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-2xl items-center justify-center shadow-2xl">
              <Sparkles size={20} stroke="#38BDF8" />
           </TouchableOpacity>
        </View>

        {/* Display Pane */}
        <View className="flex-1 justify-end items-end pb-8">
           <View className="items-end w-full">
              <MotiView 
                from={{ opacity: 0, translateY: 10 }}
                animate={{ opacity: 1, translateY: 0 }}
                key={`expr-${expression}`}
                className="mb-3"
              >
                <Text className="text-slate-500 font-mono text-2xl tracking-tighter" numberOfLines={1}>{expression || ' '}</Text>
              </MotiView>
              <MotiView
                from={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                key={`display-${display}`}
              >
                <Text 
                  adjustsFontSizeToFit
                  numberOfLines={1}
                  className="text-slate-50 font-outfitBold text-8xl tracking-tightest"
                >
                  {display}
                </Text>
              </MotiView>
           </View>
        </View>

        {/* Numpad Pane */}
        <MotiView 
          from={{ opacity: 0, translateY: 40 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'spring', delay: 100 }}
          style={{ marginBottom: insets.bottom + 20 }}
          className="pb-2"
        >
          {rows.map((row, rid) => (
            <View key={rid} className="flex-row items-center w-full">
               {row.map((btn, bid) => (
                 <CalcButton 
                   key={bid} 
                   label={btn.label} 
                   type={(btn as any).type} 
                   active={(btn as any).active}
                   onPress={btn.onPress} 
                 />
               ))}
            </View>
          ))}
        </MotiView>
      </View>
    </Container>
  );
}
