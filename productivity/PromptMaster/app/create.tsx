import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Save, Plus, Hash, PenTool, Layout } from 'lucide-react-native';
import { usePromptMasterStore, Prompt } from '../store/usePromptMasterStore';
import { Container } from '../components/ui/Container';
import { NeoInput } from '../components/ui/NeoInput';
import { GradientButton } from '../components/ui/GradientButton';
import { useHaptics } from '../hooks/useHaptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CreatePrompt() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { addPrompt } = usePromptMasterStore();
  const { light, success } = useHaptics();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Personal');
  const [content, setContent] = useState('');

  const handleSave = () => {
    if (!title || !content) return;

    // Extract variables between {{ }}
    const variableRegex = /{{(.*?)}}/g;
    const variables: string[] = [];
    let match;
    while ((match = variableRegex.exec(content)) !== null) {
      if (!variables.includes(match[1])) {
        variables.push(match[1]);
      }
    }

    const newPrompt: Prompt = {
      id: Date.now().toString(),
      title,
      category,
      content,
      variables,
      lastUsed: new Date().toISOString(),
      isFavorite: false
    };

    addPrompt(newPrompt);
    success();
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleBack = () => {
    light();
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <Container scrollable>
      <ScrollView className="flex-1">
        <View 
          style={{ paddingTop: Math.max(insets.top, 24) + 20 }}
          className="px-8 pb-10"
        >
          <View className="flex-row items-center justify-between mb-10">
          <TouchableOpacity 
            onPress={handleBack}
            className="w-12 h-12 bg-white/5 rounded-2xl items-center justify-center border border-white/10"
          >
            <ChevronLeft size={24} stroke="#FFFFFF" />
          </TouchableOpacity>
          <Text className="text-white font-outfit text-2xl">New Prompt</Text>
          <View className="w-12" />
        </View>

        <View className="space-y-6">
          <NeoInput 
            label="Title"
            placeholder="e.g. Email Composer"
            icon={Layout}
            value={title}
            onChangeText={setTitle}
          />

          <NeoInput 
            label="Category"
            placeholder="e.g. Work, Creative"
            icon={Hash}
            value={category}
            onChangeText={setCategory}
          />

          <View className="mb-8">
            <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mb-3 ml-2">Content (Use {'{{var_name}}'} for variables)</Text>
            <View className="bg-slate-900 border border-white/5 rounded-[32px] p-6 min-h-[200px]">
              <TextInput 
                multiline
                placeholder="Write a {{topic}} about..."
                placeholderTextColor="#475569"
                className="text-white font-inter text-md leading-6 text-top"
                value={content}
                onChangeText={setContent}
                style={{ textAlignVertical: 'top' }}
              />
            </View>
          </View>

          <GradientButton 
            title="SAVE PROMPT"
            onPress={handleSave}
            icon={<Save size={20} stroke="#FFFFFF" />}
            className="mt-4"
          />
        </View>
        </View>
      </ScrollView>
    </Container>
  );
}
