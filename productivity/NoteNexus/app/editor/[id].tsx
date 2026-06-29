import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MotiView, AnimatePresence } from 'moti';
import { ArrowLeft, Save, Eye, Edit3, Trash2, Hash, Maximize2, Minimize2, MoreVertical } from 'lucide-react-native';
import { useNoteNexusStore, Note } from '../../store/useNoteNexusStore';
import { AppHeader } from '../../components/ui/AppHeader';
import { GlassCard } from '../../components/ui/GlassCard';

const { width } = Dimensions.get('window');

export default function ZenEditor() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { notes, addNote, updateNote, deleteNote } = useNoteNexusStore();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [tags, setTags] = useState<string[]>([]);

  // Load note if editing
  useEffect(() => {
    if (id && id !== 'new') {
      const note = notes.find(n => n.id === id);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
        setTags(note.tags);
      }
    }
  }, [id, notes]);

  const extractTags = useCallback((text: string) => {
    const tagMatch = text.match(/#(\w+)/g);
    if (tagMatch) {
      const uniqueTags = Array.from(new Set(tagMatch.map(t => t.slice(1))));
      setTags(uniqueTags);
    }
  }, []);

  const handleSave = () => {
    const noteData = {
      title: title || 'Untitled Note',
      content,
      tags,
      category: 'General',
    };

    if (id === 'new') {
      addNote(noteData);
      router.back();
    } else {
      updateNote(id as string, noteData);
      // Auto-save logic could go here, but manual save is fine for now
      router.back();
    }
  };

  const handleDelete = () => {
    if (id && id !== 'new') {
      deleteNote(id as string);
      router.back();
    }
  };

  return (
    <View className="flex-1 bg-surface">
      <View className="flex-1">

        {/* Header (Hidden in focus mode) */}
        {!isFocusMode && (
          <AppHeader 
            title={id === 'new' ? 'Captured Idea' : 'Refining Idea'} 
            showBack={true}
            rightAction={
              <View className="flex-row items-center">
                <TouchableOpacity onPress={() => setIsEditing(!isEditing)} className="p-2 mr-2">
                  {isEditing ? <Eye size={20} color="#0F172A" /> : <Edit3 size={20} color="#4F46E5" />}
                </TouchableOpacity>
                {id !== 'new' && (
                  <TouchableOpacity onPress={handleDelete} className="p-2">
                    <Trash2 size={20} color="#EF4444" />
                  </TouchableOpacity>
                )}
              </View>
            }
          />
        )}

        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <ScrollView className="flex-1 px-8 bg-white" showsVerticalScrollIndicator={false}>
            {/* Title Input */}
            <TextInput
              placeholder="Title your connection..."
              placeholderTextColor="#94A3B8"
              className="text-slate-900 font-outfitBold text-3xl mt-6 mb-2"
              value={title}
              onChangeText={setTitle}
              onFocus={() => setIsFocusMode(true)}
              onBlur={() => setIsFocusMode(false)}
            />

            {/* Tags Ribbon */}
            <View className="flex-row items-center mb-8">
              <Hash size={14} color="#4F46E5" className="mr-2" />
              {tags.map((tag, i) => (
                <View key={i} className="bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100 mr-2">
                  <Text className="text-[10px] text-indigo-600 font-inter font-medium">#{tag}</Text>
                </View>
              ))}
              {tags.length === 0 && <Text className="text-slate-400 font-inter text-[10px]">No active links</Text>}
            </View>

            {isEditing ? (
              <TextInput
                multiline
                placeholder="Unfold your thoughts here..."
                placeholderTextColor="#CBD5E1"
                className="text-slate-700 font-inter text-lg min-h-[500px] leading-8"
                textAlignVertical="top"
                value={content}
                onChangeText={(text) => {
                  setContent(text);
                  extractTags(text);
                }}
                onFocus={() => setIsFocusMode(true)}
                onBlur={() => setIsFocusMode(false)}
              />
            ) : (
              <View className="flex-1 pb-10">
                <Text className="text-slate-800 font-inter text-lg leading-8">
                  {content || 'Your canvas is currently blank.'}
                </Text>
              </View>
            )}
          </ScrollView>

          {/* Bottom Bar / Floating Save */}
          {!isFocusMode && (
            <View className="p-8 border-t border-slate-100 bg-white">
              <TouchableOpacity
                className="w-full bg-slate-900 h-14 rounded-2xl items-center justify-center flex-row shadow-lg shadow-slate-300"
                onPress={handleSave}
              >
                <Save size={20} color="#FFFFFF" className="mr-2" />
                <Text className="text-white font-outfitSemi text-lg">Secure in Vault</Text>
              </TouchableOpacity>
            </View>
          )}
        </KeyboardAvoidingView>

      </View>
    </View>

  );
}
