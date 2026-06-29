import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Dimensions, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MotiView, AnimatePresence } from 'moti';
import { ChevronLeft, Share2, Trash2, FileText, Check, Download, Layers, Scan as ScanIcon, Type } from 'lucide-react-native';
import { useScanSwiftStore } from '../../store/useScanSwiftStore';
import * as Sharing from 'expo-sharing';
import * as Print from 'expo-print';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function ScanPreview() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { scans, removeScan, updateScan } = useScanSwiftStore();
  const scan = scans.find(s => s.id === id);

  const [activeFilter, setActiveFilter] = useState('original');
  const [showOCR, setShowOCR] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  if (!scan) return <View className="flex-1 bg-surface" />;

  const handleShare = async () => {
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(scan.uri);
    }
  };

  const generatePDF = async () => {
    setIsExporting(true);
    try {
      const html = `
        <html>
          <body style="margin:0; padding:0; background:#fff; display:flex; justify-content:center; align-items:center;">
             <img src="${scan.uri}" style="width:100%; height:auto;" />
          </body>
        </html>
      `;
      const { uri } = await Print.printToFileAsync({ html, base64: false });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsExporting(false);
    }
  };


  const handleDelete = () => {
    removeScan(scan.id);
    router.back();
  };

  const mockOCR = "EXTRACTED DATA:\n----------------\nREF-ID: 992-X-11\nDATE: 2026-03-21\nLOCATION: HQ SECTOR 7\nSTATUS: VERIFIED\n\nNotes: Document integrity confirmed at 98.4%. Edge detection success.";

  return (
    <View className="flex-1 bg-surface">
      {/* Dynamic Header */}
      <View className="pt-16 px-6 pb-6 flex-row items-center justify-between z-10">
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-12 h-12 bg-white/5 rounded-2xl items-center justify-center border border-white/10"
        >
          <ChevronLeft size={24} stroke="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-white font-outfit text-lg" numberOfLines={1}>{scan.name}</Text>
        <TouchableOpacity 
          onPress={generatePDF}
          disabled={isExporting}
          className={`w-12 h-12 rounded-2xl items-center justify-center border ${isExporting ? 'bg-accent/50 border-accent/20' : 'bg-accent/20 border-accent/20'}`}
        >
          <FileText size={24} stroke="#22D3EE" />
        </TouchableOpacity>
      </View>


      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Main Image View */}
        <View className="px-6 mb-8">
          <MotiView 
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[40px] overflow-hidden bg-slate-900 border border-white/10 shadow-2xl"
          >
            <Image 
              source={{ uri: scan.uri }}
              style={{ width: width - 48, height: 450, resizeMode: 'cover' }}
              className={activeFilter === 'bw' ? 'grayscale' : (activeFilter === 'doc' ? 'contrast-125' : '')}
            />
            
            {showOCR && (
              <MotiView 
                from={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={StyleSheet.absoluteFill}
                className="bg-accent/80 p-8 justify-center"
              >
                <Text className="text-slate-950 font-mono text-[12px] leading-5">{mockOCR}</Text>
                <TouchableOpacity 
                  className="mt-6 bg-slate-950 self-start px-6 py-3 rounded-xl flex-row items-center"
                  onPress={() => setShowOCR(false)}
                >
                  <Check size={16} stroke="#22D3EE" className="mr-2" />
                  <Text className="text-accent font-mono text-[10px]">VERIFIED</Text>
                </TouchableOpacity>
              </MotiView>
            )}
          </MotiView>
        </View>

        {/* Action Grid */}
        <View className="px-6 pb-20">
          <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mb-4 ml-1">Asset Enhancement</Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mb-8">
            {[
              { id: 'original', label: 'Original', icon: ScanIcon },
              { id: 'bw', label: 'B&W Mono', icon: Layers },
              { id: 'doc', label: 'High Contrast', icon: FileText }
            ].map((f) => (
              <TouchableOpacity
                key={f.id}
                onPress={() => setActiveFilter(f.id)}
                className={`mr-3 px-5 py-4 rounded-3xl border flex-row items-center ${activeFilter === f.id ? 'bg-accent border-accent' : 'bg-white/5 border-white/10'}`}
              >
                <f.icon size={18} stroke={activeFilter === f.id ? '#020617' : '#94A3B8'} />
                <Text className={`font-outfitSemi text-sm ml-2 ${activeFilter === f.id ? 'text-slate-950' : 'text-slate-400'}`}>{f.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View className="flex-row space-x-4">
            <TouchableOpacity 
              onPress={() => setShowOCR(true)}
              className="flex-1 bg-slate-950 h-16 rounded-3xl border border-white/10 flex-row items-center justify-center mr-2"
            >
              <Type size={20} stroke="#FFFFFF" className="mr-2" />
              <Text className="text-white font-outfitSemi">Extract OCR</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={handleDelete}
              className="w-16 h-16 bg-rose-500/10 rounded-3xl border border-rose-500/20 items-center justify-center"
            >
              <Trash2 size={20} stroke="#F43F5E" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Persistence Bar */}
      <View className="absolute bottom-10 self-center">
        <TouchableOpacity 
          onPress={() => router.replace('/')}
          className="bg-accent px-10 py-4 rounded-full shadow-lg shadow-accent/30"
        >
          <Text className="text-slate-950 font-outfitSemi">Save to Vault</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
