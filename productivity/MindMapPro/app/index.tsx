import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, TouchableOpacity, FlatList, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, Plus, Map, Trash2, Calendar, Sparkles, Zap, BrainCircuit } from 'lucide-react-native';
import { useMindMapStore } from '../store/useMindMapStore';
import { GlassCard } from '../components/ui/GlassCard';
import { NeoInput } from '../components/ui/NeoInput';
import { Container } from '../components/ui/Container';
import { useHaptics } from '../hooks/useHaptics';
import { LinearGradient } from 'expo-linear-gradient';

export default function MindMapLibrary() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { maps, addMap, deleteMap } = useMindMapStore();
  const { light, medium, warning } = useHaptics();
  const [search, setSearch] = useState('');

  const numColumns = width > 1200 ? 3 : (width > 768 ? 2 : 1);
  const isWide = width > 768;

  const filteredMaps = useMemo(() => 
    maps.filter(m => m.title.toLowerCase().includes(search.toLowerCase())),
    [maps, search]
  );

  const handleCreate = useCallback(() => {
    medium();
    router.push('/create');
  }, [medium, router]);

  const handleNavigate = useCallback((id: string) => {
    light();
    router.push({ pathname: '/canvas/[id]', params: { id } });
  }, [light, router]);

  const handleDelete = useCallback((id: string) => {
    warning();
    deleteMap(id);
  }, [deleteMap, warning]);

  return (
    <Container gradientColors={['rgba(79, 70, 229, 0.08)', 'transparent']}>
      <View className="pt-20 px-8 pb-4">
        <View className="flex-row items-center justify-between mb-8">
           <View>
             <View className="flex-row items-center mb-1">
                <BrainCircuit size={20} color="#4F46E5" className="mr-2" />
                <Text className="text-indigo-600 font-mono text-[10px] uppercase tracking-[3px]">Brain Engine</Text>
             </View>
             <Text className="text-slate-900 font-outfit text-4xl tracking-tight">MindMapPro</Text>
           </View>
           <TouchableOpacity 
             onPress={handleCreate}
             activeOpacity={0.7}
             className="w-14 h-14 bg-indigo-600 rounded-[22px] items-center justify-center shadow-lg shadow-indigo-500/30"
           >
             <Plus size={32} stroke="#FFFFFF" />
           </TouchableOpacity>
        </View>

        <NeoInput 
           placeholder="Search logic maps..."
           icon={Search}
           value={search}
           onChangeText={setSearch}
           className="mb-8"
        />
      </View>

      <FlatList 
        data={filteredMaps}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        key={numColumns} // Force re-render on column change
        columnWrapperStyle={numColumns > 1 ? { gap: 24 } : undefined}
        contentContainerStyle={{ 
          paddingHorizontal: 24, 
          paddingBottom: 100, 
          maxWidth: 1200, 
          alignSelf: 'center',
          width: '100%'
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center justify-center pt-32">
             <View className="w-24 h-24 bg-slate-50 rounded-[40px] items-center justify-center mb-6 border border-slate-100">
                <Map size={40} stroke="#94A3B8" strokeWidth={1.5} />
             </View>
             <Text className="text-slate-900 font-outfit text-xl mb-2 text-center">No active maps</Text>
             <Text className="text-slate-500 text-center px-10">Deploy your first neural node to start visualizing complex data chains.</Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <GlassCard delay={index * 100} className={`mb-5 overflow-hidden border border-slate-100 shadow-sm ${isWide ? 'flex-1' : ''}`}>
            <TouchableOpacity 
              onPress={() => handleNavigate(item.id)}
              activeOpacity={0.9}
            >
              <View className="p-7">
                <View className="flex-row items-center justify-between mb-6">
                  <View className="flex-row items-center flex-1">
                    <View className="w-12 h-12 bg-slate-50 rounded-2xl items-center justify-center mr-4 border border-slate-200">
                      <Zap size={20} stroke="#D97706" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-slate-900 font-outfitSemi text-xl leading-tight" numberOfLines={1}>{item.title}</Text>
                      <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest mt-1">
                        {item.nodes.length} Nodes • {item.connections.length} Neural Links
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity 
                    onPress={() => handleDelete(item.id)}
                    className="w-10 h-10 bg-red-50 rounded-xl items-center justify-center border border-red-100"
                  >
                    <Trash2 size={16} stroke="#EF4444" />
                  </TouchableOpacity>
                </View>
                
                <View className="flex-row items-center justify-between pt-6 border-t border-slate-50">
                  <View className="flex-row items-center">
                    <Calendar size={12} stroke="#94A3B8" />
                    <Text className="text-slate-400 font-inter text-[10px] ml-2 uppercase">Synced: {new Date(item.lastUsed).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
                  </View>
                  <LinearGradient
                    colors={['#2563EB', '#4F46E5']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    className="px-3 py-1 rounded-full shadow-sm"
                  >
                    <Text className="text-white font-mono text-[8px] uppercase font-bold">Encrypted</Text>
                  </LinearGradient>
                </View>
              </View>
            </TouchableOpacity>
          </GlassCard>
        )}
      />
    </Container>
  );
}
