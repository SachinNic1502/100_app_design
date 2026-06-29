import React, { useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { Share2, Network, ChevronLeft, GitBranch, Terminal } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useNoteNexusStore, Note } from '../store/useNoteNexusStore';
import { AppHeader } from '../components/ui/AppHeader';
import { GlassCard } from '../components/ui/GlassCard';

const { width, height } = Dimensions.get('window');

export default function SemanticGraph() {
  const router = useRouter();
  const { notes } = useNoteNexusStore();

  const nodes = useMemo(() => {
    return notes.map((note) => ({
      ...note,
      x: 30 + Math.random() * (width - 150),
      y: 50 + Math.random() * (height - 300),
      size: 40 + (note.tags.length * 10) + (note.content.length / 50)
    }));
  }, [notes]);

  return (
    <View className="flex-1 bg-surface">
      <View className="flex-1">

        <AppHeader 
          title="Semantic Graph" 
          showBack={true}
          rightAction={
            <TouchableOpacity className="p-2 bg-indigo-500/20 rounded-lg">
              <Share2 size={20} color="#818CF8" />
            </TouchableOpacity>
          }
        />

        <View className="flex-1 relative bg-white">
          <View className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5">
            <Network size={width * 0.8} color="#4F46E5" strokeWidth={0.5} />
          </View>
          
          {nodes.map((node, i) => (
            <Node key={node.id} node={node} />
          ))}

          {nodes.length === 0 && (
            <View className="flex-1 items-center justify-center p-10 mt-[-100px]">
              <Text className="text-slate-400 font-inter text-center">Your knowledge graph is currently expanding.{"\n"}Add notes and links to see the network.</Text>
            </View>
          )}

          {/* Stats Bar */}
          <MotiView 
            from={{ translateY: 100 }}
            animate={{ translateY: 0 }}
            className="absolute bottom-10 left-6 right-6"
          >
            <GlassCard className="p-5 flex-row justify-between items-center border border-slate-100 bg-white/90 shadow-xl shadow-indigo-100">
              <View className="flex-row items-center">
                <GitBranch size={16} color="#4F46E5" />
                <Text className="text-slate-900 font-outfitSemi text-sm ml-3">Network Density: {nodes.length > 0 ? (nodes.length * 1.5).toFixed(0) : 0}</Text>
              </View>
              <View className="flex-row items-center">
                <Terminal size={12} color="#94A3B8" />
                <Text className="text-slate-400 font-mono text-[10px] ml-2">CORE-OS v2.1</Text>
              </View>
            </GlassCard>
          </MotiView>
        </View>
      </View>
    </View>

  );
}

const Node = ({ node }: any) => {
  const router = useRouter();

  return (
    <MotiView
      from={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', delay: Math.random() * 500 }}
      style={{
        position: 'absolute',
        left: node.x,
        top: node.y,
      }}
    >
      <MotiView
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ loop: true, duration: 3000 + (Math.random() * 2000) }}
        className="items-center justify-center"
      >
        <TouchableOpacity 
          activeOpacity={0.8}
          onPress={() => router.push({ pathname: '/editor/[id]', params: { id: node.id } })}
          className="rounded-full bg-white border border-indigo-100 items-center justify-center shadow-xl shadow-indigo-100 p-4"
          style={{ width: node.size, height: node.size }}
        >

          <Text className="text-slate-800 font-outfitSemi text-[10px] text-center" numberOfLines={2}>
            {node.title.slice(0, 10)}
          </Text>
          <View className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1 absolute bottom-2" />
        </TouchableOpacity>
      </MotiView>
    </MotiView>
  );
};

