import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Image, ScrollView, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { MotiView, AnimatePresence } from 'moti';
import { Zap, Camera, Image as ImageIcon, X, Check, Copy, FileText, Share2, Trash2, Maximize, Settings, FileDigit } from 'lucide-react-native';
import { useScanSwiftStore, Scan } from '../store/useScanSwiftStore';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function ScanSwiftDashboard() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);
  const { scans, addScan, removeScan } = useScanSwiftStore();
  
  const [isScanning, setIsScanning] = useState(false);
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const [lastScanUri, setLastScanUri] = useState<string | null>(null);
  const [scanMode, setScanMode] = useState<'PDF' | 'OCR' | 'DASH'>('PDF');
  const [processingStatus, setProcessingStatus] = useState<string>('');
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState({
    autoSave: true,
    cloudSync: false,
    highQuality: true
  });

  if (!permission) return <View className="flex-1 bg-surface" />;
  if (!permission.granted) {
    return (
      <View className="flex-1 bg-surface items-center justify-center p-8">
        <View className="w-20 h-20 bg-accent/20 rounded-full items-center justify-center mb-6">
          <Camera size={40} stroke="#22D3EE" />
        </View>
        <Text className="text-white font-outfit text-2xl mb-2">Camera Access</Text>
        <Text className="text-neutral-muted font-inter text-center mb-8">
          ScanSwift requires camera access to document high-fidelity scans.
        </Text>
        <TouchableOpacity 
          className="bg-accent px-8 py-4 rounded-2xl shadow-lg shadow-accent/30"
          onPress={requestPermission}
        >
          <Text className="text-slate-950 font-outfitSemi text-lg">Grant Access</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCapture = async () => {
    if (cameraRef.current) {
      setIsScanning(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setProcessingStatus('ACQUIRING DATA...');
      
      try {
        const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
        
        // Simulation steps
        const steps = [
          'CORRECTING PERSPECTIVE...',
          'OPTIMIZING CONTRAST...',
          scanMode === 'OCR' ? 'EXTRACTING TEXT DATA...' : 'FINALIZING ASSET...'
        ];

        for (const step of steps) {
          setProcessingStatus(step);
          await new Promise(resolve => setTimeout(resolve, 600));
        }

        const ocrText = scanMode === 'OCR' 
          ? "CONFIDENTIAL DOCUMENT\n\nProject: ScanSwift\nStatus: Active\nEncryption: 256-bit AES\n\nThis document contains high-fidelity character recognition data processed by the ScanSwift neural engine."
          : undefined;

        const newScan: Scan = {
          id: Math.random().toString(36).substr(2, 9),
          uri: photo.uri,
          name: `${scanMode}_${new Date().getTime().toString().slice(-6)}`,
          date: new Date().toLocaleDateString(),
          size: scanMode === 'PDF' ? '2.4 MB' : '0.8 MB',
          type: scanMode === 'PDF' ? 'pdf' : 'image',
          tags: scanMode === 'OCR' ? ['OCR', 'Digital'] : [scanMode === 'PDF' ? 'PDF' : 'Archive', 'Raw'],
          ocrText
        };

        addScan(newScan);
        setLastScanUri(photo.uri);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (err) {
        console.error(err);
      } finally {
        setProcessingStatus('');
        setTimeout(() => setIsScanning(false), 200);
      }
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });

    if (!result.canceled) {
      const newScan: Scan = {
        id: Math.random().toString(36).substr(2, 9),
        uri: result.assets[0].uri,
        name: `Import_${new Date().getTime()}`,
        date: new Date().toLocaleDateString(),
        size: '0.8 MB',
        type: 'image',
        tags: ['Imported']
      };
      addScan(newScan);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  return (
    <View className="flex-1 bg-surface">
      {isCameraOn ? (
        <CameraView 
          style={StyleSheet.absoluteFill}
          flash={flash}
          ref={cameraRef}
        />
      ) : (
        <View className="flex-1 bg-slate-900 items-center justify-center">
          <MotiView
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ loop: true, duration: 2000 }}
            className="w-40 h-40 bg-white/5 rounded-full items-center justify-center border border-white/10"
          >
            <Camera size={48} stroke="#1E293B" />
          </MotiView>
          <Text className="text-slate-500 font-mono text-[10px] mt-4 uppercase tracking-[4px]">Optical Sensor Offline</Text>
        </View>
      )}
      
      {/* Scanner Overlay UI */}
      {isCameraOn && (
        <View className="absolute inset-0 items-center justify-center pointer-events-none">
          <View className="w-64 h-[400px] border-2 border-accent/30 rounded-[40px] relative overflow-hidden">
            {/* Laser Animation */}
            <MotiView 
              from={{ translateY: 0 }}
              animate={{ translateY: 400 }}
              transition={{
                type: 'timing',
                duration: 2000,
                loop: true,
              }}
              className="absolute top-0 left-0 right-0 h-1 bg-accent shadow-lg shadow-accent"
            />
            <LinearGradient
              colors={['transparent', 'rgba(34, 211, 238, 0.1)', 'transparent']}
              className="absolute inset-0"
            />
          </View>

          {/* Techy Corners */}
          <View className="absolute top-[20%] left-[10%] w-10 h-10 border-t-2 border-l-2 border-accent" />
          <View className="absolute top-[20%] right-[10%] w-10 h-10 border-t-2 border-r-2 border-accent" />
          <View className="absolute bottom-[20%] left-[10%] w-10 h-10 border-b-2 border-l-2 border-accent" />
          <View className="absolute bottom-[20%] right-[10%] w-10 h-10 border-b-2 border-r-2 border-accent" />
        </View>
      )}

      {/* Top HUD */}
      <View className="absolute top-14 left-6 right-6 flex-row justify-between items-center">
        <View className="bg-slate-950 px-4 py-2 rounded-2xl flex-row items-center border border-white/10">
          <View className={`w-2 h-2 rounded-full ${scanMode === 'OCR' ? 'bg-amber-400' : 'bg-laser'} mr-2 animate-pulse`} />
          <Text className="text-white font-mono text-[10px] uppercase">{scanMode} ENGINE ACTIVE</Text>
        </View>
        <View className="flex-row">
          <TouchableOpacity 
            onPress={() => setIsCameraOn(!isCameraOn)}
            className={`w-12 h-12 rounded-2xl items-center justify-center ${isCameraOn ? 'bg-slate-950' : 'bg-rose-500'} border border-white/10 mr-3`}
          >
            <Maximize size={20} stroke={isCameraOn ? "#FFFFFF" : "#FFFFFF"} />
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => setFlash(flash === 'on' ? 'off' : 'on')}
            className={`w-12 h-12 rounded-2xl items-center justify-center ${flash === 'on' ? 'bg-accent' : 'bg-slate-950'} border border-white/10`}
          >
            <Zap size={20} stroke={flash === 'on' ? '#020617' : '#FFFFFF'} fill={flash === 'on' ? '#020617' : 'none'} />
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => setIsSettingsOpen(true)}
            className="w-12 h-12 bg-slate-950 rounded-2xl items-center justify-center ml-3 border border-white/10"
          >
            <Settings size={20} stroke="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Capture Indicator Label */}
      <AnimatePresence>
        {isScanning && (
          <MotiView 
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            exit={{ opacity: 0 }}
            className={`absolute top-[160px] self-center ${scanMode === 'OCR' ? 'bg-amber-400' : 'bg-accent'} px-4 py-1.5 rounded-full`}
          >
            <Text className="text-slate-950 font-mono text-[9px] font-bold">
              {processingStatus || (scanMode === 'OCR' ? 'CHARACTER RECOGNITION IN PROGRESS...' : 'OPTIMIZING EDGE DETECTION...')}
            </Text>
          </MotiView>
        )}
      </AnimatePresence>

      {/* Bottom Controls Area */}
      <View className="absolute bottom-12 left-0 right-0 items-center justify-center">
        <View className="flex-row items-center justify-evenly w-full px-10 mb-8">
          <TouchableOpacity 
            onPress={pickImage}
            className="w-14 h-14 bg-slate-950/80 rounded-[24px] items-center justify-center border border-white/10"
          >
            <ImageIcon size={24} stroke="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={handleCapture}
            className="w-20 h-20 rounded-full border-4 border-white items-center justify-center p-1 shadow-2xl"
          >
            <View className="w-full h-full bg-accent rounded-full items-center justify-center">
              <Camera size={32} stroke="#020617" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            className="w-14 h-14 bg-slate-950/80 rounded-[24px] items-center justify-center border border-white/10"
            onPress={() => router.push('/history')}
          >
            <View className="relative">
              <FileDigit size={24} stroke="#FFFFFF" />
              {scans.length > 0 && (
                <View className="absolute -top-2 -right-2 bg-accent w-5 h-5 rounded-full items-center justify-center">
                  <Text className="text-slate-950 font-mono text-[10px] font-bold">{scans.length}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Mode Selector */}
        <View className="bg-slate-950 flex-row px-8 py-3 rounded-full border border-white/10">
           {['PDF', 'OCR', 'DASH'].map((mode) => (
             <TouchableOpacity 
               key={mode} 
               onPress={() => {
                 Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                 setScanMode(mode as any);
               }}
             >
               <Text className={`font-mono text-[10px] mx-4 uppercase ${scanMode === mode ? 'text-accent' : 'text-white/40'}`}>
                 {mode}
               </Text>
             </TouchableOpacity>
           ))}
        </View>
      </View>

      {/* Settings Panel */}
      <AnimatePresence>
        {isSettingsOpen && (
          <>
            <MotiView
              from={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1 }}
              style={{ zIndex: 999 }}
              className="absolute inset-0 bg-black"
              onStartShouldSetResponder={() => true}
              onResponderRelease={() => setIsSettingsOpen(false)}
            />
            <MotiView
              from={{ translateY: 400 }}
              animate={{ translateY: 0 }}
              exit={{ translateY: 400 }}
              style={{ zIndex: 1000 }}
              className="absolute bottom-0 left-0 right-0 bg-black rounded-t-[40px] p-8 border-t border-white/10"
            >
              <View className="w-12 h-1 bg-white/10 self-center rounded-full mb-8" />
              <View className="flex-row items-center justify-between mb-8">
                <View className="flex-row items-center">
                  <View className="w-12 h-12 bg-accent/20 rounded-2xl items-center justify-center mr-4">
                     <Camera size={24} stroke="#22D3EE" />
                  </View>
                  <View>
                    <Text className="text-white font-outfit text-2xl">Terminal Settings</Text>
                    <Text className="text-slate-500 font-mono text-[10px] uppercase">Engine Version: 2.1.0-Stable</Text>
                  </View>
                </View>
                <TouchableOpacity 
                  onPress={() => setIsSettingsOpen(false)}
                  className="w-10 h-10 bg-white/5 rounded-full items-center justify-center"
                >
                  <X size={20} stroke="#FFFFFF" />
                </TouchableOpacity>
              </View>

              <View className="space-y-4">
                <TouchableOpacity 
                  onPress={() => setSettings({...settings, autoSave: !settings.autoSave})}
                  className="bg-white/5 p-5 rounded-3xl flex-row items-center justify-between border border-white/10"
                >
                  <View className="flex-row items-center">
                    <View className="w-10 h-10 bg-accent/20 rounded-xl items-center justify-center mr-4">
                      <Copy size={20} stroke="#22D3EE" />
                    </View>
                    <Text className="text-white font-outfitSemi text-lg">Auto-Archive Scans</Text>
                  </View>
                  <View className={`w-6 h-6 rounded-full border-2 ${settings.autoSave ? 'bg-accent border-accent' : 'border-white/20'}`} />
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={() => setSettings({...settings, cloudSync: !settings.cloudSync})}
                  className="bg-white/5 p-5 rounded-3xl flex-row items-center justify-between border border-white/10"
                >
                  <View className="flex-row items-center">
                    <View className="w-10 h-10 bg-purple-500/20 rounded-xl items-center justify-center mr-4">
                      <Zap size={20} stroke="#A855F7" />
                    </View>
                    <Text className="text-white font-outfitSemi text-lg">Real-time Cloud Sync</Text>
                  </View>
                  <View className={`w-6 h-6 rounded-full border-2 ${settings.cloudSync ? 'bg-purple-500 border-purple-500' : 'border-white/20'}`} />
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={() => setSettings({...settings, highQuality: !settings.highQuality})}
                  className="bg-white/5 p-5 rounded-3xl flex-row items-center justify-between border border-white/10"
                >
                  <View className="flex-row items-center">
                    <View className="w-10 h-10 bg-emerald-500/20 rounded-xl items-center justify-center mr-4">
                      <Maximize size={20} stroke="#10B981" />
                    </View>
                    <Text className="text-white font-outfitSemi text-lg">High-Fidelity Engine</Text>
                  </View>
                  <View className={`w-6 h-6 rounded-full border-2 ${settings.highQuality ? 'bg-emerald-500 border-emerald-500' : 'border-white/20'}`} />
                </TouchableOpacity>
              </View>
              
              <View className="mt-10 mb-4 items-center">
                 <Text className="text-slate-600 font-mono text-[9px] uppercase">Quantum-ID: SS-7729-ALPHA</Text>
              </View>
            </MotiView>
          </>
        )}
      </AnimatePresence>
    </View>
  );
}
