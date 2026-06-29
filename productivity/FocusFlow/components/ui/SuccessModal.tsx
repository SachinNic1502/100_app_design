import React from 'react';
import { View, Text, TouchableOpacity, Modal, Dimensions } from 'react-native';
import { MotiView, AnimatePresence } from 'moti';
import { Trophy, PartyPopper, CheckCircle2 } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import { GradientButton } from './GradientButton';

const { width, height } = Dimensions.get('window');

interface Props {
  isVisible: boolean;
  onDismiss: () => void;
  mode: string;
}

export const SuccessModal: React.FC<Props> = ({ isVisible, onDismiss, mode }) => {
  return (
    <Modal
      transparent
      visible={isVisible}
      animationType="none"
      onRequestClose={onDismiss}
    >
      <View className="flex-1 items-center justify-center">
        {/* Backdrop */}
        <BlurView
          intensity={60}
          tint="dark"
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        />
        
        <AnimatePresence>
          {isVisible && (
            <MotiView
              from={{ opacity: 0, scale: 0.9, translateY: 20 }}
              animate={{ opacity: 1, scale: 1, translateY: 0 }}
              exit={{ opacity: 0, scale: 0.9, translateY: -20 }}
              className="w-[85%] bg-indigo-950/90 border border-indigo-500/30 rounded-[40px] p-8 items-center shadow-2xl"
            >
              {/* Icon Decoration */}
              <MotiView
                from={{ rotate: '0deg', scale: 0.5 }}
                animate={{ rotate: '360deg', scale: 1 }}
                transition={{ type: 'spring', damping: 12 }}
                className="w-24 h-24 bg-primary-start/20 rounded-full items-center justify-center mb-6"
              >
                <Trophy size={48} color="#3B82F6" strokeWidth={1.5} />
              </MotiView>

              <Text className="text-white font-outfit text-3xl text-center mb-2">
                Session Complete!
              </Text>
              
              <Text className="text-slate-400 font-inter text-base text-center mb-8 px-4">
                Excellent work! You've finished your {mode} session. Take a moment to breathe.
              </Text>

              <View className="w-full">
                <GradientButton onPress={onDismiss}>
                  <View className="flex-row items-center justify-center">
                    <CheckCircle2 size={20} color="#F8FAFC" />
                    <Text className="text-neutral-lead font-outfitSemi text-lg ml-2">Awesome</Text>
                  </View>
                </GradientButton>
              </View>

              {/* Decorative Party Poppers */}
              <MotiView
                animate={{ 
                  translateY: [0, -10, 0],
                  rotate: ['-10deg', '10deg', '-10deg']
                }}
                transition={{ loop: true, duration: 2000 }}
                style={{ position: 'absolute', top: 20, right: 20 }}
              >
                <PartyPopper size={24} color="#34D399" opacity={0.5} />
              </MotiView>
              
              <MotiView
                animate={{ 
                  translateY: [0, 10, 0],
                  rotate: ['10deg', '-10deg', '10deg']
                }}
                transition={{ loop: true, duration: 2500 }}
                style={{ position: 'absolute', bottom: 100, left: 20 }}
              >
                <PartyPopper size={24} color="#818CF8" opacity={0.5} />
              </MotiView>
            </MotiView>
          )}
        </AnimatePresence>
      </View>
    </Modal>
  );
};
