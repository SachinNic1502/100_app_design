import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Save, Code, Hash, Trash2, Zap, Terminal, Check, Info } from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useSnippetStore } from '../store/useSnippetStore';
import { Toast } from '../components/ui/Toast';

const LANGUAGES = ['Javascript', 'Typescript', 'Python', 'CSS', 'HTML', 'Markdown', 'Bash'];

export default function AddSnippet() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { light, heavy, success } = useHaptics();
  const { addSnippet } = useSnippetStore();
  
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [tags, setTags] = useState('');
  const [showToast, setShowToast] = useState(false);

  const isDesktop = width > 1024;

  const handleSave = () => {
    if (title.trim() && code.trim()) {
      success();
      addSnippet(
        title.trim(),
        code.trim(),
        language,
        tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
      );
      router.replace('/');
    }
  };

  const clearEditor = () => {
    heavy();
    setCode('');
    setTitle('');
    setTags('');
    setLanguage(LANGUAGES[0]);
  };

  const HighlightedPreview = ({ code, language }: { code: string, language: string }) => {
    const lines = code.split('\n');
    const keywords = ['import', 'const', 'export', 'function', 'return', 'class', 'from', 'if', 'else', 'for', 'while', 'let', 'var', 'async', 'await', 'use', 'try', 'catch', 'throw', 'interface', 'type', 'boolean', 'string', 'number', 'null', 'undefined', 'true', 'false'];
    const operators = ['=', '==', '===', '!=', '!==', '>', '<', '>=', '<=', '+', '-', '*', '/', '%', '&&', '||', '!', '=>'];
    
    return (
      <View className="bg-slate-950 p-8 rounded-[48px] border border-slate-800 shadow-2xl min-h-[400px]">
        {lines.length === 0 || (lines.length === 1 && lines[0] === '') ? (
          <View className="items-center justify-center flex-1 py-20 opacity-20">
            <Terminal size={48} stroke="#1E293B" className="mb-4" />
            <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-widest font-bold">No Code Yet</Text>
          </View>
        ) : (
          lines.slice(0, 15).map((line, idx) => (
            <View key={idx} className="flex-row items-center mb-1">
              <Text className="text-slate-800 font-mono text-[10px] w-6 mr-6 text-right select-none">{idx + 1}</Text>
              <Text className="flex-1 font-mono text-xs leading-5">
                {line.split(' ').map((word, wIdx) => {
                  const cleaned = word.replace(/[();,{}[\]]/g, '');
                  const isKeyword = keywords.includes(cleaned);
                  const isString = word.startsWith("'") || word.startsWith('"') || word.startsWith('`');
                  const isLogic = operators.includes(word);
                  const isNumber = /^\d+(\.\d+)?$/.test(cleaned);
                  
                  return (
                    <Text 
                      key={wIdx} 
                      className={isKeyword ? 'text-amber-400 font-bold' : isString ? 'text-emerald-400' : isLogic ? 'text-rose-400' : isNumber ? 'text-cyan-400' : 'text-slate-300'}
                    >
                      {word}{' '}
                    </Text>
                  )
                })}
              </Text>
            </View>
          ))
        )}
        {lines.length > 15 && <Text className="text-slate-800 font-mono text-[10px] mt-2">... {lines.length - 15} more lines</Text>}
      </View>
    );
  };

  return (
    <Container gradientColors={['#0F172A', '#020617']} useMaxWidth={true} scrollable={true}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`${isDesktop ? 'px-20' : 'px-6'}`}>
           
           {/* Header Responsive */}
           <View className="flex-row items-center justify-between mb-10 w-full">
              <TouchableOpacity 
                onPress={() => router.replace('/')}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-900 border border-slate-800 rounded-xl sm:rounded-2xl items-center justify-center shadow-lg hover:bg-slate-800 transition-all"
              >
                <ChevronLeft size={20} stroke="#F8FAFC" />
              </TouchableOpacity>
              <View className="items-center flex-shrink-1 px-2">
                <Text className="text-slate-50 font-outfitBold text-lg sm:text-2xl tracking-tighter text-center">Add Code</Text>
                <Text className="text-slate-500 font-inter text-[8px] sm:text-[10px] uppercase tracking-[2px] sm:tracking-[4px] mt-1 text-center">New Snippet</Text>
              </View>
              <TouchableOpacity 
                onPress={handleSave}
                disabled={!title.trim() || !code.trim()}
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl items-center justify-center border transition-all
                  ${title.trim() && code.trim() ? 'bg-amber-500 border-amber-400 shadow-xl shadow-amber-500/30' : 'bg-slate-900 border-slate-800 opacity-40'}`}
              >
                <Save size={18} stroke={title.trim() && code.trim() ? "#000000" : "#475569"} />
              </TouchableOpacity>
           </View>

           <View className={`${isDesktop ? 'flex-row space-x-12 flex-1' : 'flex-1'}`}>
              
              {/* Left Column: Metadata Inputs */}
              <View className={`${isDesktop ? 'w-1/3' : 'space-y-6 mb-8'}`}>
                 <View className="bg-slate-900/40 p-1 rounded-[40px] border border-slate-800/60 shadow-xl overflow-hidden mb-8">
                    <View className="p-8">
                       <View className="flex-row items-center mb-6">
                          <Terminal size={14} stroke="#F59E0B" className="mr-3" />
                          <Text className="text-slate-100 font-outfitSemi text-lg">Details</Text>
                       </View>

                       <View className="space-y-6">
                          <View>
                             <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest mb-3 font-bold">Snippet Name</Text>
                             <TextInput 
                               value={title}
                               onChangeText={setTitle}
                               placeholder="e.g. Center a Div"
                               placeholderTextColor="#475569"
                               className="bg-slate-950 border border-slate-800 rounded-2xl h-14 px-5 text-slate-100 font-outfitSemi text-sm focus:border-amber-500/40"
                             />
                          </View>

                          <View>
                             <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest mb-3 font-bold">Tags (Comma separated)</Text>
                             <TextInput 
                               value={tags}
                               onChangeText={setTags}
                               placeholder="e.g. css, flex, layout"
                               placeholderTextColor="#475569"
                               className="bg-slate-950 border border-slate-800 rounded-2xl h-14 px-5 text-slate-100 font-outfitSemi text-sm focus:border-amber-500/40"
                             />
                          </View>
                       </View>
                    </View>
                 </View>

                 {/* Desktop Hint Box */}
                 {isDesktop && (
                    <MotiView from={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-slate-900 border border-slate-800 rounded-[48px] border-dashed">
                       <Info size={24} stroke="#38BDF8" className="mb-4" />
                       <Text className="text-slate-500 font-inter text-sm leading-6">
                          Select the language carefully for the best syntax highlighting experience. 
                          You can add tags to help you find this snippet later.
                       </Text>
                    </MotiView>
                 )}
              </View>

              {/* Code Editor & Live Preview Partition */}
                 <View className={`${isDesktop ? 'w-[64%] flex-row space-x-8 pb-10' : 'flex-1 space-y-8 pb-20'}`}>
                 <View className={`${isDesktop ? 'w-1/2' : 'w-full'} bg-slate-900/40 p-1 rounded-[48px] border border-slate-800/60 shadow-2xl overflow-hidden flex-1 min-h-[400px]`}>
                    <View className="p-8 flex-1">
                       
                       <View className="mb-8">
                          <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest mb-3 font-bold">Language</Text>
                          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-grow-0">
                             {LANGUAGES.map(lang => (
                               <TouchableOpacity 
                                 key={lang}
                                 onPress={() => { light(); setLanguage(lang); }}
                                 className={`px-5 py-2.5 rounded-xl mr-2 border transition-all
                                   ${language === lang ? 'bg-amber-500/20 border-amber-500/50' : 'bg-slate-950 border-slate-800'}`}
                               >
                                  <Text className={`font-outfitBold text-[10px] uppercase tracking-widest ${language === lang ? 'text-amber-400' : 'text-slate-500'}`}>{lang}</Text>
                               </TouchableOpacity>
                             ))}
                          </ScrollView>
                       </View>

                       <View className="flex-row items-center justify-between mb-6">
                          <View className="flex-row items-center">
                             <Code size={18} stroke="#F59E0B" className="mr-4" />
                             <Text className="text-slate-100 font-outfitSemi text-lg">Editor</Text>
                          </View>
                          <TouchableOpacity onPress={clearEditor} className="bg-rose-500/10 px-3 py-1.5 rounded-xl border border-rose-500/20">
                             <Text className="text-rose-400 font-inter text-[9px] font-bold uppercase">Reset</Text>
                          </TouchableOpacity>
                       </View>

                       <TextInput 
                         multiline
                         value={code}
                         onChangeText={setCode}
                         className="flex-1 bg-slate-950 border border-slate-800 rounded-3xl p-6 text-slate-100 font-mono text-xs focus:border-amber-500/40"
                         style={{ textAlignVertical: 'top' }}
                         placeholder="// Paste your code here..."
                         placeholderTextColor="#1E293B"
                         autoCapitalize="none"
                         autoCorrect={false}
                       />
                    </View>
                 </View>

                 <View className={`${isDesktop ? 'w-1/2' : 'w-full'}`}>
                    <View className="flex-row items-center mb-6">
                       <Zap size={14} stroke="#F59E0B" className="mr-3" />
                       <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest font-bold">Preview</Text>
                    </View>
                    <HighlightedPreview code={code} language={language} />
                 </View>
              </View>
           </View>

           {/* Save Button for Desktop */}
           {isDesktop && (
              <TouchableOpacity 
                onPress={handleSave}
                disabled={!title.trim() || !code.trim()}
                className={`h-20 rounded-[32px] flex-row items-center justify-center shadow-2xl mb-10 transition-all
                  ${title.trim() && code.trim() ? 'bg-amber-500 shadow-amber-500/40' : 'bg-slate-900 border border-slate-800 opacity-40'}`}
              >
                 <Save size={24} color="#000000" />
                 <Text className="text-slate-950 font-outfitBold text-xl ml-6">Save Snippet</Text>
              </TouchableOpacity>
           )}
        </View>
      </KeyboardAvoidingView>
      <Toast visible={showToast} message="Draft saved to your vault!" />
    </Container>
  );
}
