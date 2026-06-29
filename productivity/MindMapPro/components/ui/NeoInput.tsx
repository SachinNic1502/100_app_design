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
      <Text className="text-slate-400 font-mono text-[10px] uppercase tracking-[2px] mb-3 ml-2">
        {label}
      </Text>
    )}
    <View className={`bg-slate-50 rounded-2xl px-5 py-4 border ${error ? 'border-red-500/50' : 'border-slate-200'} flex-row items-center shadow-sm`}>
      {Icon && (
        <View className="mr-4">
          <Icon size={18} stroke={error ? "#F43F5E" : "#94A3B8"} />
        </View>
      )}
      <TextInput 
        className="flex-1 text-slate-900 font-inter text-md placeholder:text-slate-400"
        placeholderTextColor="#94A3B8"
        selectionColor="#4F46E5"
        {...props}
      />
    </View>
    {error && (
      <Text className="text-red-500 font-inter text-[10px] mt-2 ml-2">
        {error}
      </Text>
    )}
  </View>
);
