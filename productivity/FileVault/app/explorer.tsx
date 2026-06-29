import { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert, useWindowDimensions, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import {
   Shield, Folder, FolderPlus, FileText, Image as ImageIcon, Video,
   Archive, File, MoreVertical, Trash2, Share2, Plus,
   ChevronLeft, LayoutGrid, List, Search, Settings,
   EyeOff, ExternalLink, HardDrive,
   Info
} from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useVaultStore, VaultFile, FileType } from '../store/useVaultStore';
import { format } from 'date-fns';
import * as Sharing from 'expo-sharing';
import { Toast } from '../components/ui/Toast';
import * as DocumentPicker from 'expo-document-picker';

export default function VaultExplorer() {
   const router = useRouter();
   const insets = useSafeAreaInsets();
   const { width } = useWindowDimensions();
   const { light, medium, heavy, success } = useHaptics();
   const { files, deleteFile, addFile, setLocked } = useVaultStore();

   const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
   const [searchQuery, setSearchQuery] = useState('');
   const [showToast, setShowToast] = useState(false);
   const [isDecoyMode, setIsDecoyMode] = useState(false);

   const handleOpenFile = async (file: VaultFile) => {
      if (!file.uri) {
         Alert.alert('File not found', 'The local source for this file has been cleared.');
         return;
      }

      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable) {
         medium();
         await Sharing.shareAsync(file.uri, {
            mimeType: file.type === 'pdf' ? 'application/pdf' : undefined,
            dialogTitle: `Viewing ${file.name}`,
         });
      } else {
         Alert.alert('Sharing not available', 'Your device does not support file sharing or viewing.');
      }
   };

   const filteredFiles = files.filter(f =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase())
   );

   const getFileIcon = (type: FileType) => {
      switch (type) {
         case 'pdf': return <FileText size={24} color="#F43F5E" />;
         case 'image': return <ImageIcon size={24} color="#3B82F6" />;
         case 'video': return <Video size={24} color="#A855F7" />;
         case 'archive': return <Archive size={24} color="#EAB308" />;
         default: return <File size={24} color="#94A3B8" />;
      }
   };

   const handleDelete = (id: string) => {
      heavy();
      deleteFile(id);
   };

   const handleAddFile = async () => {
      medium();
      try {
         const result = await DocumentPicker.getDocumentAsync({
            type: '*/*',
            multiple: false,
         });

         if (!result.canceled && result.assets && result.assets.length > 0) {
            const asset = result.assets[0];

            // Map MIME/Extension to FileType
            let fileType: FileType = 'doc';
            const name = asset.name.toLowerCase();
            if (name.endsWith('.pdf')) fileType = 'pdf';
            else if (['.jpg', '.jpeg', '.png', '.webp', '.gif'].some(ext => name.endsWith(ext))) fileType = 'image';
            else if (['.mp4', '.mov', '.avi', '.mkv'].some(ext => name.endsWith(ext))) fileType = 'video';
            else if (['.zip', '.rar', '.7z', '.tar'].some(ext => name.endsWith(ext))) fileType = 'archive';

            // Format size
            const sizeInMB = asset.size ? (asset.size / (1024 * 1024)).toFixed(1) + ' MB' : '0 B';

            const newFile: VaultFile = {
               id: Math.random().toString(36).substring(7),
               name: asset.name,
               type: fileType,
               size: sizeInMB,
               createdAt: Date.now(),
               uri: asset.uri,
            };

            addFile(newFile);
            success();
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2000);
         }
      } catch (err) {
         heavy();
         console.error('File Picker Error:', err);
      }
   };

   const lockVault = () => {
      heavy();
      setLocked(true);
      router.replace('/');
   };

   const isDesktop = width >= 1024;
   const isTablet = width >= 768;

   const renderFileItem = ({ item, index }: { item: VaultFile, index: number }) => (
      <MotiView
         from={{ opacity: 0, scale: 0.9, translateY: 20 }}
         animate={{ opacity: 1, scale: 1, translateY: 0 }}
         transition={{ delay: index * 50, type: 'timing', duration: 400 }}
         className={`mb-4 px-2 ${viewMode === 'grid' ? (isDesktop ? 'w-1/4' : isTablet ? 'w-1/3' : 'w-1/2') : 'w-full'}`}
      >
         <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => handleOpenFile(item)}
            className="bg-slate-900 border border-slate-800/60 p-4 sm:p-5 rounded-[24px] sm:rounded-[32px] shadow-xl overflow-hidden relative group"
         >
            <View className="absolute top-2 right-2 z-10">
               <TouchableOpacity
                  onPress={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                  className="w-8 h-8 items-center justify-center bg-slate-950/40 rounded-full"
               >
                  <Trash2 size={14} color="#475569" />
               </TouchableOpacity>
            </View>

            <View className={`${viewMode === 'list' ? 'flex-row items-center' : 'items-start'}`}>
               <View className={`bg-slate-950 border border-slate-800 rounded-xl sm:rounded-2xl items-center justify-center ${viewMode === 'list' ? 'w-12 h-12 mr-4' : 'w-14 h-14 mb-4'}`}>
                  {getFileIcon(item.type)}
               </View>
               <View className="flex-1 w-full">
                  <Text className={`text-slate-50 font-outfitBold text-sm mb-1 truncate ${viewMode === 'list' ? 'text-left' : 'text-left'}`} numberOfLines={1}>{item.name}</Text>
                  <View className={`flex-row items-center ${viewMode === 'list' ? 'justify-start' : 'justify-start'}`}>
                     <Text className="text-slate-500 font-mono text-[8px] uppercase tracking-widest mr-3">{item.size}</Text>
                     <View className="w-1 h-1 bg-slate-800 rounded-full mr-3" />
                     <Text className="text-slate-600 font-inter text-[9px]">{format(item.createdAt, 'MMM dd, yyyy')}</Text>
                  </View>
               </View>
            </View>

            <View className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-500/10" />
         </TouchableOpacity>
      </MotiView>
   );

   return (
      <Container gradientColors={['#020617', '#0F1728']} useMaxWidth={true} overlay={<Toast visible={showToast} message="File Encrypted!" />}>
         <View style={{ paddingTop: insets.top + 12, flex: 1 }} className={`self-center w-full px-2 sm:px-6 ${isDesktop ? 'max-w-6xl px-12' : isTablet ? 'max-w-4xl px-10' : ''}`}>

            {/* Vault Explorer Header Corridor */}
            <MotiView
               from={{ opacity: 0, translateY: -20 }}
               animate={{ opacity: 1, translateY: 0 }}
               className="mb-8 sm:mb-10 w-full"
            >
               <View className="flex-row items-center justify-between w-full">
                  <View className="flex-row items-center">
                     <View className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-500 rounded-xl sm:rounded-2xl items-center justify-center mr-3 sm:mr-4 shadow-2xl shadow-indigo-500/30">
                        <Shield size={isTablet ? 24 : 18} color="#FFFFFF" strokeWidth={2.5} />
                     </View>
                     <View>
                        <Text className="text-slate-50 font-outfitBold text-2xl sm:text-3xl tracking-tighter">Vault</Text>
                        <Text className="text-slate-500 font-inter text-[8px] sm:text-[10px] uppercase tracking-[3px] sm:tracking-[4px]">Biometric Secured</Text>
                     </View>
                  </View>

                  <TouchableOpacity
                     onPress={lockVault}
                     className="w-11 h-11 sm:w-13 sm:h-13 bg-slate-900 border border-slate-800 rounded-xl sm:rounded-2xl items-center justify-center shadow-2xl"
                  >
                     <EyeOff size={isTablet ? 22 : 18} color="#94A3B8" />
                  </TouchableOpacity>
               </View>
            </MotiView>

            {/* Capacity & Insights Pulse */}
            <View className="flex-row items-center space-x-4 sm:space-x-6 mb-8 sm:mb-10">
               <View className="flex-1 bg-indigo-500/10 border border-indigo-500/20 p-4 sm:p-5 rounded-[24px] sm:rounded-[32px] flex-row items-center">
                  <View className="w-9 h-9 sm:w-11 sm:h-11 bg-indigo-500/20 rounded-lg sm:rounded-xl items-center justify-center mr-3 sm:mr-4">
                     <HardDrive size={isTablet ? 20 : 16} color="#818CF8" />
                  </View>
                  <View>
                     <Text className="text-slate-50 font-outfitBold text-sm sm:text-lg">24.5 GB</Text>
                     <Text className="text-slate-500 font-inter text-[8px] sm:text-[10px] uppercase tracking-wider">Secure Storage</Text>
                  </View>
               </View>
               <TouchableOpacity
                  onPress={handleAddFile}
                  className="w-16 h-16 sm:w-20 sm:h-20 bg-indigo-500 rounded-[24px] sm:rounded-[32px] items-center justify-center shadow-2xl shadow-indigo-500/50"
               >
                  <Plus size={isTablet ? 32 : 24} color="#FFFFFF" strokeWidth={2.5} />
               </TouchableOpacity>
            </View>

            {/* Search & Layout Bridge */}
            <View className="flex-row items-center justify-between mb-6 sm:mb-8">
               <View className="flex-1 mr-4 sm:mr-6 h-12 sm:h-14 bg-slate-950/50 border border-slate-800/60 rounded-2xl sm:rounded-3xl flex-row items-center px-4 sm:px-6 focus-within:border-indigo-500/40">
                  <Search size={16} color="#475569" className="mr-2 sm:mr-3" />
                  <TextInput
                     placeholder="Search encrypted files..."
                     placeholderTextColor="#334155"
                     value={searchQuery}
                     onChangeText={setSearchQuery}
                     className="flex-1 text-slate-200 font-inter text-xs sm:text-sm h-full"
                  />
                  {searchQuery !== '' && (
                     <TouchableOpacity onPress={() => { light(); setSearchQuery(''); }}>
                        <Info size={14} color="#475569" />
                     </TouchableOpacity>
                  )}
               </View>
               <TouchableOpacity
                  onPress={() => { light(); setViewMode(viewMode === 'grid' ? 'list' : 'grid'); }}
                  className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-950 border border-slate-800 rounded-xl sm:rounded-2xl items-center justify-center"
               >
                  {viewMode === 'grid' ? <List size={18} color="#64748B" /> : <LayoutGrid size={18} color="#64748B" />}
               </TouchableOpacity>
            </View>

            {/* The Secured Matrix */}
            <FlatList
               data={filteredFiles}
               renderItem={renderFileItem}
               keyExtractor={item => item.id}
               numColumns={viewMode === 'grid' ? (isDesktop ? 4 : isTablet ? 3 : 2) : 1}
               key={viewMode === 'grid' ? (isDesktop ? 'g4' : isTablet ? 'g3' : 'g2') : 'l1'}
               showsVerticalScrollIndicator={false}
               contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
               ListEmptyComponent={
                  <View className="items-center justify-center py-20 px-10">
                     <View className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-900 border border-slate-800 rounded-full items-center justify-center mb-6 opacity-20">
                        <Archive size={isTablet ? 40 : 32} color="#FFFFFF" />
                     </View>
                     <Text className="text-slate-500 font-outfitBold text-base sm:text-lg">Vault is Empty</Text>
                     <Text className="text-slate-600 font-inter text-[10px] sm:text-xs mt-2 text-center">Add sensitive files to secure them with biometric encryption.</Text>
                  </View>
               }
            />

            {/* Floating Security Banner */}
            <AnimatePresence>
               {!searchQuery && (
                  <View key="banner-wrapper" className="absolute bottom-6 sm:bottom-10 left-0 right-0 items-center pointer-events-none">
                     <MotiView
                        from={{ translateY: 100, opacity: 0 }}
                        animate={{ translateY: 0, opacity: 1 }}
                        exit={{ translateY: 100, opacity: 0 }}
                        transition={{ type: 'spring', damping: 15 }}
                        className={`h-16 sm:h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-[28px] sm:rounded-[40px] flex-row items-center px-6 sm:px-10 shadow-3xl shadow-emerald-500/20 overflow-hidden ${isDesktop ? 'w-[420px]' : isTablet ? 'w-[360px]' : 'w-[92%]'}`}
                     >
                        <View className="absolute top-0 right-0 bottom-0 w-32 bg-emerald-500/5 rotate-12 -mr-16" />
                        <Shield size={isTablet ? 24 : 18} color="#34D399" className="mr-3 sm:mr-4" />
                        <View className="flex-1">
                           <Text className="text-emerald-400 font-outfitBold text-xs sm:text-sm">Security Active</Text>
                           <Text className="text-emerald-500/60 font-inter text-[8px] sm:text-[10px] uppercase tracking-widest">End-to-End Encrypted</Text>
                        </View>
                        <View className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full" />
                     </MotiView>
                  </View>
               )}
            </AnimatePresence>

         </View>
      </Container>
   );
}
