import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MotiView, AnimatePresence } from 'moti';
import { CheckCircle2 } from 'lucide-react-native';

interface ToastProps {
  visible: boolean;
  message: string;
}

export const Toast = ({ visible, message }: ToastProps) => {
  return (
    <AnimatePresence>
      {visible && (
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999, alignItems: 'center', justifyContent: 'center' }}>
          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/60"
          />
          <MotiView
            from={{ opacity: 0, scale: 0.8, translateY: 20 }}
            animate={{ opacity: 1, scale: 1, translateY: 0 }}
            exit={{ opacity: 0, scale: 0.8, translateY: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="bg-emerald-500 px-10 py-6 rounded-[48px] flex-row items-center shadow-2xl shadow-emerald-500/80 border border-emerald-400/20"
          >
            <CheckCircle2 size={24} color="#FFFFFF" className="mr-4" />
            <Text className="text-white font-outfitBold text-lg">{message}</Text>
          </MotiView>
        </View>
      )}
    </AnimatePresence>
  );
};
