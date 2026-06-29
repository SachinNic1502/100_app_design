import { View, ViewProps } from 'react-native';

interface GlassCardProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({ children, className = '', ...props }: GlassCardProps) {
  return (
    <View 
      className={`bg-white w-full rounded-3xl border border-slate-100 shadow-sm shadow-slate-200 ${className}`}

      {...props}
    >
      {children}
    </View>
  );
}
