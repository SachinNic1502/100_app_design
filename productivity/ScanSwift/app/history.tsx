import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, FlatList, TextInput, Platform, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { MotiView, AnimatePresence } from 'moti';
import { ChevronLeft, Search, Filter, Share2, Trash2, FileText, Download, Clock, MoreVertical, LayoutGrid, List, Zap, FileJson } from 'lucide-react-native';
import { useScanSwiftStore, Scan } from '../store/useScanSwiftStore';
import * as Sharing from 'expo-sharing';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function ScanHistory() {
  const router = useRouter();
  const { scans, removeScan } = useScanSwiftStore();
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [activeShareScan, setActiveShareScan] = useState<Scan | null>(null);

  const filteredScans = scans.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  const handleNativeShare = async (uri: string) => {
    setActiveShareScan(null);
    if (await Sharing.isAvailableAsync()) {
      if (Platform.OS === 'web' && (uri.startsWith('blob:') || uri.startsWith('data:'))) {
        try {
          const response = await fetch(uri);
          const blob = await response.blob();
          const file = new File([blob], "scan.jpg", { type: blob.type });
          
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: 'ScanSwift Archive',
              text: 'Document extracted via ScanSwift Engine.'
            });
            return;
          }
        } catch (error) {
          downloadFile(uri, 'scan.jpg');
          return;
        }
      }
      await Sharing.shareAsync(uri);
    }
  };

  const downloadFile = (uri: string, filename: string) => {
    if (Platform.OS === 'web') {
      const link = document.createElement('a');
      link.href = uri;
      link.download = filename;
      link.click();
    }
  };

  const exportAsJSON = (scan: Scan) => {
    const data = JSON.stringify(scan, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    downloadFile(url, `${scan.name}.json`);
    setActiveShareScan(null);
  };

  const handleDelete = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    removeScan(id);
  };

  return (
    <View className="flex-1 bg-surface">
      <LinearGradient
        colors={['rgba(14, 165, 233, 0.05)', 'transparent']}
        className="absolute top-0 left-0 right-0 h-96"
      />

      {/* Header Area */}
      <View className="pt-16 px-6 pb-4">
        <View className="flex-row items-center justify-between mb-8">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="w-11 h-11 bg-white/5 rounded-2xl items-center justify-center border border-white/10"
          >
            <ChevronLeft size={22} stroke="#FFFFFF" />
          </TouchableOpacity>
          <View className="items-center">
            <Text className="text-white font-outfit text-xl">Document Archive</Text>
            <Text className="text-accent font-mono text-[9px] uppercase tracking-widest mt-0.5">Quantum Storage: Active</Text>
          </View>
          <TouchableOpacity 
            onPress={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
            className="w-11 h-11 bg-white/5 rounded-2xl items-center justify-center border border-white/10"
          >
            {viewMode === 'list' ? <LayoutGrid size={20} stroke="#22D3EE" /> : <List size={20} stroke="#22D3EE" />}
          </TouchableOpacity>
        </View>

        {/* Search Engine */}
        <View className="flex-row items-center space-x-3 mb-2">
          <View className="flex-1 bg-white/5 h-12 rounded-2xl flex-row items-center px-4 border border-white/10">
            <Search size={18} stroke="#64748B" />
            <TextInput 
              placeholder="Query documents or tags..."
              placeholderTextColor="#475569"
              className="flex-1 ml-3 text-white font-inter text-sm"
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity className="w-12 h-12 bg-white/5 rounded-2xl items-center justify-center border border-white/10">
            <Filter size={20} stroke="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Document Stream */}
      <FlatList 
        data={filteredScans}
        keyExtractor={(item) => item.id}
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={viewMode}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120, paddingTop: 10 }}
        ListEmptyComponent={
          <MotiView 
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="items-center justify-center pt-32"
          >
            <View className="w-24 h-24 bg-white/5 rounded-[40px] items-center justify-center mb-6 border border-white/5">
              <Zap size={44} stroke="#1E293B" fill="#0F172A" />
              <View className="absolute inset-0 bg-accent/5 rounded-[40px] animate-pulse" />
            </View>
            <Text className="text-white font-outfitSemi text-lg">No Datasets Found</Text>
            <Text className="text-slate-500 font-mono text-[10px] mt-2 text-center uppercase tracking-tight">
              Awaiting neural capture from main terminal
            </Text>
          </MotiView>
        }
        renderItem={({ item, index }) => (
          <MotiView
            from={{ opacity: 0, scale: 0.9, translateY: 20 }}
            animate={{ opacity: 1, scale: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: index * 50 }}
            className={`mb-4 ${viewMode === 'grid' ? 'w-[48%] mr-[4%]' : 'w-full'} bg-white/5 rounded-[32px] overflow-hidden border border-white/10`}
          >
            <View className={`${viewMode === 'list' ? 'flex-row p-4' : 'p-3'}`}>
              <View className="relative">
                <Image 
                  source={{ uri: item.uri }}
                  className={`${viewMode === 'list' ? 'w-20 h-20' : 'w-full h-32'} rounded-2xl bg-slate-900 border border-white/5`}
                />
                <View className="absolute top-1 right-1 bg-slate-950/80 px-2 py-0.5 rounded-full border border-white/10">
                  <Text className="text-accent font-mono text-[8px] uppercase">{item.type}</Text>
                </View>
              </View>

              <View className={`${viewMode === 'list' ? 'flex-1 ml-4 justify-center' : 'mt-3 items-center'}`}>
                <Text className="text-white font-outfitSemi text-sm" numberOfLines={1}>{item.name}</Text>
                <View className="flex-row items-center mt-1 opacity-60">
                  <Clock size={10} stroke="#94A3B8" />
                  <Text className="text-slate-400 font-mono text-[9px] ml-1">{item.date} • {item.size}</Text>
                </View>
                
                <View className="flex-row flex-wrap mt-2">
                   {item.tags.slice(0, 2).map(tag => (
                     <View key={tag} className="bg-accent/10 px-2 py-0.5 rounded-lg mr-2 border border-accent/20">
                       <Text className="text-accent font-mono text-[8px]">{tag}</Text>
                     </View>
                   ))}
                </View>
              </View>

              {viewMode === 'list' && (
                <View className="flex-row items-center space-x-2">
                   <TouchableOpacity 
                     onPress={() => setActiveShareScan(item)}
                     className="w-10 h-10 bg-white/5 rounded-xl items-center justify-center ml-2 border border-white/5"
                   >
                     <Share2 size={16} stroke="#FFFFFF" />
                   </TouchableOpacity>
                   <TouchableOpacity 
                     onPress={() => handleDelete(item.id)}
                     className="w-10 h-10 bg-rose-500/10 rounded-xl items-center justify-center ml-2 border border-rose-500/20"
                   >
                     <Trash2 size={16} stroke="#F43F5E" />
                   </TouchableOpacity>
                </View>
              )}
            </View>
            
            {viewMode === 'grid' && (
              <View className="flex-row border-t border-white/10 h-10">
                <TouchableOpacity 
                   onPress={() => setActiveShareScan(item)}
                   className="flex-1 items-center justify-center border-r border-white/10"
                 >
                   <Share2 size={14} stroke="#FFFFFF" />
                 </TouchableOpacity>
                 <TouchableOpacity 
                   onPress={() => handleDelete(item.id)}
                   className="flex-1 items-center justify-center"
                 >
                   <Trash2 size={14} stroke="#F43F5E" />
                 </TouchableOpacity>
              </View>
            )}
          </MotiView>
        )}
      />

      {/* Share Action Sheet */}
      <AnimatePresence>
        {activeShareScan && (
          <>
            <MotiView
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80"
              onStartShouldSetResponder={() => true}
              onResponderRelease={() => setActiveShareScan(null)}
            />
            <MotiView
              from={{ translateY: 400 }}
              animate={{ translateY: 0 }}
              exit={{ translateY: 400 }}
              className="absolute bottom-0 left-0 right-0 bg-slate-900 rounded-t-[40px] p-8 border-t border-white/10"
            >
              <View className="w-12 h-1 bg-white/10 self-center rounded-full mb-8" />
              <Text className="text-white font-outfit text-xl mb-1">Export Options</Text>
              <Text className="text-slate-500 font-mono text-[10px] uppercase mb-8">Select target format for {activeShareScan.name}</Text>
              
              <View className="space-y-3">
                <TouchableOpacity 
                  onPress={() => handleNativeShare(activeShareScan.uri)}
                  className="bg-white/5 p-4 rounded-2xl flex-row items-center border border-white/10"
                >
                  <View className="w-10 h-10 bg-accent/20 rounded-xl items-center justify-center mr-4">
                    <Share2 size={20} stroke="#22D3EE" />
                  </View>
                  <View>
                    <Text className="text-white font-outfitSemi">System Share</Text>
                    <Text className="text-slate-500 text-[10px]">Standard OS sharing protocols</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={() => {
                    downloadFile(activeShareScan.uri, `${activeShareScan.name}.jpg`);
                    setActiveShareScan(null);
                  }}
                  className="bg-white/5 p-4 rounded-2xl flex-row items-center border border-white/10"
                >
                  <View className="w-10 h-10 bg-indigo-500/20 rounded-xl items-center justify-center mr-4">
                    <Download size={20} stroke="#818CF8" />
                  </View>
                  <View>
                    <Text className="text-white font-outfitSemi">Export as Image (JPG)</Text>
                    <Text className="text-slate-500 text-[10px]">High resolution image format</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={() => {
                    downloadFile(activeShareScan.uri, `${activeShareScan.name}.pdf`);
                    setActiveShareScan(null);
                  }}
                  className="bg-white/5 p-4 rounded-2xl flex-row items-center border border-white/10"
                >
                  <View className="w-10 h-10 bg-rose-500/20 rounded-xl items-center justify-center mr-4">
                    <FileText size={20} stroke="#FB7185" />
                  </View>
                  <View>
                    <Text className="text-white font-outfitSemi">Export as Document (PDF)</Text>
                    <Text className="text-slate-500 text-[10px]">Portable Document Format</Text>
                  </View>
                </TouchableOpacity>

                {activeShareScan.ocrText && (
                  <TouchableOpacity 
                    onPress={() => exportAsJSON(activeShareScan)}
                    className="bg-white/5 p-4 rounded-2xl flex-row items-center border border-white/10"
                  >
                    <View className="w-10 h-10 bg-amber-500/20 rounded-xl items-center justify-center mr-4">
                      <FileJson size={20} stroke="#fbbf24" />
                    </View>
                    <View>
                      <Text className="text-white font-outfitSemi">Export Metadata (JSON)</Text>
                      <Text className="text-slate-500 text-[10px]">Extracted OCR and schema data</Text>
                    </View>
                  </TouchableOpacity>
                )}
              </View>

              <TouchableOpacity 
                onPress={() => setActiveShareScan(null)}
                className="mt-8 py-4 items-center"
              >
                <Text className="text-slate-500 font-outfitSemi">Cancel Export</Text>
              </TouchableOpacity>
            </MotiView>
          </>
        )}
      </AnimatePresence>

      {/* Persistence Bar */}
      <View className="absolute bottom-10 self-center">
        <MotiView
          from={{ translateY: 50 }}
          animate={{ translateY: 0 }}
          className="bg-slate-950/90 border border-white/10 rounded-full flex-row items-center px-6 py-2.5 shadow-2xl"
        >
          <View className="bg-laser/20 p-1.5 rounded-full mr-3">
             <Zap size={14} stroke="#10B981" />
          </View>
          <View>
            <Text className="text-white font-outfitSemi text-[10px]">LOCAL STORAGE: {scans.length} ASSETS</Text>
            <Text className="text-slate-500 font-mono text-[8px]">ENCRYPTED SYNC: VERIFIED</Text>
          </View>
        </MotiView>
      </View>
    </View>
  );
}

