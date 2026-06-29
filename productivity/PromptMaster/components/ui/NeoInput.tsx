import React from 'react';
import { View, TextInput, Text, TextInputProps } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

interface NeoInputProps extends TextInputProps {
  label?: string;
  icon?: LucideIcon;
  error?: string;
  className?: string;
}

export const NeoInput = ({ 
  label, 
  icon: Icon, 
  error, 
  className = '', 
  ...props 
}: NeoInputProps) => (
  <View className={`mb-6 ${className}`}>
    {label && (
      <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mb-3 ml-2">
        {label}
      </Text>
    )}
    <View className={`bg-slate-900/50 rounded-2xl px-5 py-4 border ${error ? 'border-rose-500/50' : 'border-white/5'} flex-row items-center shadow-2xl`}>
      {Icon && (
        <View className="mr-4">
          <Icon size={18} stroke={error ? "#F43F5E" : "#64748B"} />
        </View>
      )}
      <TextInput 
        className="flex-1 text-white font-inter text-md placeholder:text-slate-600"
        selectionColor="#3B82F6"
        {...props}
      />
    </View>
    {error && (
      <Text className="text-rose-500 font-inter text-[10px] mt-2 ml-2">
        {error}
      </Text>
    )}
  </View>
);
