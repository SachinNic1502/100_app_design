import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export const useHaptics = () => {
  const trigger = (type: Haptics.ImpactFeedbackStyle | 'selection' | 'notification') => {
    if (Platform.OS === 'web') return;
    
    if (type === 'selection') {
      Haptics.selectionAsync();
    } else if (type === 'notification') {
       Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.impactAsync(type);
    }
  };

  return {
    light: () => trigger(Haptics.ImpactFeedbackStyle.Light),
    medium: () => trigger(Haptics.ImpactFeedbackStyle.Medium),
    heavy: () => trigger(Haptics.ImpactFeedbackStyle.Heavy),
    selection: () => trigger('selection'),
    success: () => trigger('notification'),
  };
};
