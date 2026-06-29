import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useWindowDimensions, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Shield, Fingerprint, Lock, Unlock, Grid3X3, ChevronRight, AlertCircle, Info } from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useVaultStore } from '../store/useVaultStore';
import * as LocalAuthentication from 'expo-local-authentication';

export default function UnlockScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { light, medium, heavy, success } = useHaptics();
  const { setLocked } = useVaultStore();
  
  const [authStatus, setAuthStatus] = useState<'idle' | 'authenticating' | 'failed' | 'success'>('idle');
  const [showPinPad, setShowPinPad] = useState(false);
  const [pin, setPin] = useState('');
  const [isBiometricSupported, setIsBiometricSupported] = useState(false);

  useEffect(() => {
    (async () => {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      const supported = hasHardware && isEnrolled;
      
      setIsBiometricSupported(supported);
      if (!supported) {
        setShowPinPad(true);
      }
    })();
  }, []);

  const handleBiometricAuth = async () => {
    medium();
    setAuthStatus('authenticating');
    
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to Unlock Vault',
        fallbackLabel: 'Use Passcode',
        disableDeviceFallback: false,
      });

      if (result.success) {
        success();
        setAuthStatus('success');
        setTimeout(() => {
          setLocked(false);
          router.replace('/explorer');
        }, 800);
      } else {
        heavy();
        setAuthStatus('failed');
        setTimeout(() => setAuthStatus('idle'), 2000);
      }
    } catch (e) {
      setAuthStatus('failed');
      setTimeout(() => setAuthStatus('idle'), 2000);
    }
  };

  const handlePinPress = (num: string) => {
    light();
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin === '1234') {
         success();
         setAuthStatus('success');
         setTimeout(() => {
           setLocked(false);
           router.replace('/explorer');
         }, 800);
      } else if (newPin.length === 4) {
         heavy();
         setPin('');
         setAuthStatus('failed');
         setTimeout(() => setAuthStatus('idle'), 1500);
      }
    }
  };

  const isDesktop = width >= 1024;
  const isTablet = width >= 768;

  return (
    <Container gradientColors={['#0F172A', '#020617']} useMaxWidth={true}>
      <View style={{ paddingTop: insets.top, flex: 1 }} className="items-center justify-center px-6">
        
        <MotiView 
          from={{ opacity: 0, scale: 0.9, translateY: 40 }}
          animate={{ opacity: 1, scale: 1, translateY: 0 }}
          transition={{ type: 'spring', damping: 15 }}
          className={`w-full ${isDesktop ? 'max-w-md' : isTablet ? 'max-w-sm' : 'max-w-xs'}`}
        >
          {/* Secured Identity Badge */}
          <View className="items-center mb-10">
            <MotiView
               animate={{ 
                 rotate: authStatus === 'authenticating' ? '360deg' : '0deg',
                 scale: authStatus === 'success' ? 1.2 : 1
               }}
               transition={{ loop: authStatus === 'authenticating', duration: 2000, type: 'timing' }}
               className="w-20 h-20 bg-indigo-500/10 border border-indigo-500/20 rounded-full items-center justify-center shadow-2xl shadow-indigo-500/40 mb-6"
            >
               {authStatus === 'success' ? (
                 <Unlock size={40} color="#818CF8" strokeWidth={1.5} />
               ) : (
                 <Shield size={40} color="#818CF8" strokeWidth={1.5} />
               )}
            </MotiView>
            <Text className="text-slate-50 font-outfitBold text-4xl tracking-tighter mb-2">FileVault</Text>
            <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[6px]">Biometric Secure Matrix</Text>
          </View>

          {/* Core Auth Portal */}
          <View className="bg-slate-900/40 border border-slate-800/60 rounded-[48px] p-6 sm:p-8 shadow-3xl overflow-hidden relative">
             <View className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
             
             <View className="items-center py-4">
                <AnimatePresence exitBeforeEnter={true}>
                   {!showPinPad ? (
                      <MotiView 
                        key="biometric"
                        from={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="items-center w-full"
                      >
                         {authStatus === 'idle' && (
                            <View className="items-center">
                               <TouchableOpacity 
                                  onPress={handleBiometricAuth}
                                  className="w-28 h-28 bg-indigo-500 rounded-[35px] items-center justify-center shadow-2xl shadow-indigo-500/50 mb-6"
                               >
                                  <Fingerprint size={56} color="#FFFFFF" strokeWidth={1.2} />
                               </TouchableOpacity>
                               <Text className="text-slate-500 font-inter text-xs text-center">Identity verification required</Text>
                            </View>
                         )}

                         {authStatus === 'authenticating' && (
                            <View className="items-center py-6">
                               <MotiView 
                                  animate={{ opacity: [0.3, 1, 0.3] }}
                                  transition={{ loop: true, duration: 1000, type: 'timing' }}
                                  className="w-24 h-24 bg-indigo-500/20 rounded-full items-center justify-center"
                                >
                                  <Shield size={40} color="#818CF8" className="animate-pulse" />
                               </MotiView>
                               <Text className="text-indigo-400 font-outfitBold text-lg mt-8 animate-pulse">Scanning...</Text>
                            </View>
                         )}

                         {(authStatus === 'failed' || authStatus === 'success') && (
                            <View className="items-center py-6">
                               {authStatus === 'failed' ? (
                                  <>
                                     <AlertCircle size={48} color="#F43F5E" />
                                     <Text className="text-rose-500 font-outfitBold text-lg mt-4 text-center">Failed</Text>
                                  </>
                               ) : (
                                  <>
                                     <View className="w-20 h-20 bg-emerald-500 rounded-full items-center justify-center shadow-2xl shadow-emerald-500/40">
                                        <Unlock size={32} color="#FFFFFF" />
                                     </View>
                                     <Text className="text-emerald-400 font-outfitBold text-xl mt-6">Unlocked</Text>
                                  </>
                               )}
                            </View>
                         )}
                      </MotiView>
                   ) : (
                      <MotiView 
                        key="pinpad"
                        from={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="items-center w-full"
                      >
                         <View className="flex-row space-x-4 mb-8">
                            {[1,2,3,4].map(i => (
                               <View 
                                  key={i} 
                                  className={`w-4 h-4 rounded-full border border-indigo-500/40 
                                    ${pin.length >= i ? 'bg-indigo-500' : 'bg-transparent'}`} 
                               />
                            ))}
                         </View>
                         
                         <View className="flex-row flex-wrap justify-center w-full">
                            {['1','2','3','4','5','6','7','8','9','C','0','X'].map(key => (
                               <TouchableOpacity 
                                  key={key}
                                  onPress={() => {
                                    if (key === 'C') setPin('');
                                    else if (key === 'X') setShowPinPad(false);
                                    else handlePinPress(key);
                                  }}
                                  className="w-1/3 items-center py-3"
                               >
                                  <View className={`w-14 h-14 rounded-full items-center justify-center border border-slate-800/40 
                                    ${key === 'X' || key === 'C' ? 'bg-slate-900/40' : 'bg-slate-950/20'}`}>
                                     <Text className={`text-slate-50 font-outfitBold ${key === 'X' || key === 'C' ? 'text-xs uppercase' : 'text-xl'}`}>
                                        {key}
                                     </Text>
                                  </View>
                               </TouchableOpacity>
                            ))}
                         </View>
                      </MotiView>
                   )}
                </AnimatePresence>
             </View>

             <View className="border-t border-slate-800/40 pt-6 mt-2">
                <TouchableOpacity 
                  onPress={() => { medium(); setShowPinPad(!showPinPad); setPin(''); }}
                  className="flex-row items-center justify-center"
                >
                   <Grid3X3 size={16} color="#475569" className="mr-2" />
                   <Text className="text-slate-500 font-outfitBold text-xs uppercase tracking-widest">
                      {showPinPad ? 'Use Biometrics' : 'Enter Secure Pin'}
                   </Text>
                </TouchableOpacity>
             </View>
          </View>

          <View className="flex-row items-center justify-center mt-12 space-x-6">
             <View className="items-center opacity-40">
                <Shield size={16} color="#94A3B8" />
                <Text className="text-slate-500 font-mono text-[8px] uppercase tracking-widest mt-2">E2E Encrypted</Text>
             </View>
             <View className="items-center opacity-40">
                <Lock size={16} color="#94A3B8" />
                <Text className="text-slate-500 font-mono text-[8px] uppercase tracking-widest mt-2">Local Only</Text>
             </View>
          </View>

        </MotiView>

      </View>
    </Container>
  );
}
