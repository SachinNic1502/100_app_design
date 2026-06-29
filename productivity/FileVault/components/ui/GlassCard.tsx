import { View, ViewProps } from 'react-native';

interface GlassCardProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({ children, className = '', ...props }: GlassCardProps) {
  return (
    <View 
      className={`bg-card w-full rounded-2xl border border-slate-700/50 shadow-lg ${className}`}
      {...props}
    >
      {children}
    </View>
  );
}
