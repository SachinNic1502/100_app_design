import { cssInterop } from 'react-native-css-interop';
import { MotiView, AnimatePresence } from 'moti';

// Ensure Moti handles NativeWind classes
cssInterop(MotiView, {
  className: 'style',
});

// We can add other components here if needed.
// Lucide icons work best using its standard props (size, color) 
// but we can interop individual ones if we use className on them.
