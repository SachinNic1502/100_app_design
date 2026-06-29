import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { Search, Plus, Pin, FileText, Tag, MoreHorizontal, LayoutGrid, List as ListIcon } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useNoteNexusStore, Note } from '../store/useNoteNexusStore';
import { GlassCard } from '../components/ui/GlassCard';
import { AppHeader } from '../components/ui/AppHeader';

const { width } = Dimensions.get('window');

export default function NoteVault() {
  const router = useRouter();
  const { searchQuery, setSearchQuery, getFilteredNotes, togglePin } = useNoteNexusStore();
  const [isGridView, setIsGridView] = useState(true);
  
  const notes = getFilteredNotes();
  const pinnedNotes = notes.filter(n => n.isPinned);
  const otherNotes = notes.filter(n => !n.isPinned);

  return (
    <View className="flex-1 bg-surface">
      <View className="flex-1">
        <AppHeader 
          title="NoteNexus" 

          rightAction={
            <TouchableOpacity onPress={() => setIsGridView(!isGridView)} className="p-2 bg-slate-800/50 rounded-lg">
              {isGridView ? <ListIcon size={20} color="#F8FAFC" /> : <LayoutGrid size={20} color="#F8FAFC" />}
            </TouchableOpacity>
          }
        />

        <View className="px-6 mb-4">
          <GlassCard className="flex-row items-center px-4 py-3 border border-slate-200">
            <Search size={18} color="#4F46E5" />
            <TextInput
              placeholder="Search concepts, tags, or notes..."
              placeholderTextColor="#94A3B8"
              className="flex-1 ml-3 text-slate-900 font-inter text-sm"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </GlassCard>
        </View>

        <ScrollView 
          className="flex-1 px-6" 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          {/* Pinned Section */}
          {pinnedNotes.length > 0 && (
            <View className="mb-6">
              <View className="flex-row items-center mb-3">
                <Pin size={14} color="#4F46E5" />
                <Text className="text-indigo-600 font-inter text-[10px] uppercase tracking-widest ml-2">Pinned Vault</Text>
              </View>
              <View className={isGridView ? "flex-row flex-wrap justify-between" : ""}>
                {pinnedNotes.map((note, index) => (
                  <NoteCard key={note.id} note={note} index={index} isGrid={isGridView} />
                ))}
              </View>
            </View>
          )}

          {/* All Notes Section */}
          <View>
            <View className="flex-row items-center mb-3">
              <FileText size={14} color="#64748B" />
              <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-widest ml-2">
                {searchQuery ? 'Knowledge Search' : 'Recent Connections'}
              </Text>
            </View>
            <View className={isGridView ? "flex-row flex-wrap justify-between" : ""}>
              {otherNotes.map((note, index) => (
                <NoteCard key={note.id} note={note} index={index + pinnedNotes.length} isGrid={isGridView} />
              ))}
            </View>
          </View>

          {notes.length === 0 && (
            <View className="mt-20 items-center justify-center">
              <Text className="text-neutral-muted font-inter text-center">Your vault is empty.{"\n"}Ready to capture an idea?</Text>
            </View>
          )}
        </ScrollView>


        {/* Floating Action Button */}
        <TouchableOpacity
          className="absolute bottom-10 right-8 w-16 h-16 bg-primary-start rounded-2xl items-center justify-center shadow-2xl"
          onPress={() => router.push({ pathname: '/editor/[id]', params: { id: 'new' } })}
        >

          <Plus size={32} color="#F8FAFC" strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
    </View>

  );
}

const NoteCard = ({ note, index, isGrid }: { note: Note; index: number; isGrid: boolean }) => {
  const router = useRouter();
  const { togglePin } = useNoteNexusStore();

  return (
    <MotiView
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 400, delay: index * 50 }}
      style={{ width: isGrid ? '48%' : '100%', marginBottom: 12 }}
    >
      <TouchableOpacity 
        activeOpacity={0.9} 
        onPress={() => router.push({ pathname: '/editor/[id]', params: { id: note.id } })}
      >

        <GlassCard className={`p-4 h-40 flex-col justify-between bg-white border ${note.isPinned ? 'border-indigo-400' : 'border-slate-100'}`}>
          <View>
            <View className="flex-row justify-between items-start mb-2">
              <Text className="text-slate-900 font-outfitSemi text-[15px] flex-1 mr-2" numberOfLines={1}>
                {note.title || 'Untitled'}
              </Text>
              <TouchableOpacity onPress={() => togglePin(note.id)}>
                <Pin size={12} color={note.isPinned ? '#4F46E5' : '#CBD5E1'} fill={note.isPinned ? '#4F46E5' : 'transparent'} />
              </TouchableOpacity>
            </View>
            <Text className="text-slate-600 font-inter text-xs leading-4" numberOfLines={3}>
              {note.content.replace(/[#*`\n]/g, ' ')}
            </Text>
          </View>

          <View className="flex-row items-center justify-between mt-2">
            <View className="flex-row items-center flex-1 mr-2">
              {note.tags.slice(0, 2).map((tag, i) => (
                <View key={i} className="bg-indigo-50/50 px-1.5 py-0.5 rounded border border-indigo-100 mr-1">
                  <Text className="text-[9px] text-indigo-600 font-inter">#{tag}</Text>
                </View>
              ))}
              {note.tags.length > 2 && (
                <Text className="text-[9px] text-slate-400 font-inter">+{note.tags.length - 2}</Text>
              )}
            </View>
            <Text className="text-[9px] text-slate-400 font-mono">
              {new Date(note.lastModified).toLocaleDateString([], { month: 'short', day: 'numeric' })}
            </Text>
          </View>
        </GlassCard>
      </TouchableOpacity>
    </MotiView>
  );
};


