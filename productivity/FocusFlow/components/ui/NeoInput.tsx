import React, { useState } from 'react';
import { TextInput, TextInputProps, View } from 'react-native';

interface NeoInputProps extends TextInputProps {
  className?: string;
}

export function NeoInput({ className = '', onFocus, onBlur, ...props }: NeoInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View 
      className={`rounded-xl border ${isFocused ? 'border-success' : 'border-slate-700/50'} bg-surface overflow-hidden ${className}`}
    >
      <TextInput
        className="text-neutral-lead font-inter p-4 min-h-[50px]"
        placeholderTextColor="#94A3B8"
        onFocus={(e) => {
          setIsFocused(true);
          onFocus && onFocus(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur && onBlur(e);
        }}
        {...props}
      />
    </View>
  );
}
