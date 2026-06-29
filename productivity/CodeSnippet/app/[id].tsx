import { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, useWindowDimensions, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, Copy, Trash2, Heart, Edit3, Code, Terminal, Clock, Share2, CornerDownRight, Zap } from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useSnippetStore } from '../store/useSnippetStore';
import * as Clipboard from 'expo-clipboard';
import { Toast } from '../components/ui/Toast';

// High Fidelity Syntax Highlighter View (Full)
const HighlightedCode = ({ code, language }: { code: string, language: string }) => {
  const lines = code.split('\n');
  const keywords = ['import', 'const', 'export', 'function', 'return', 'class', 'from', 'if', 'else', 'for', 'while', 'let', 'var', 'async', 'await', 'use', 'try', 'catch', 'throw', 'interface', 'type', 'boolean', 'string', 'number', 'null', 'undefined', 'true', 'false', 'new', 'this', 'super', 'extends', 'implements', 'static', 'public', 'private', 'protected', 'enum', 'yield', 'debugger', 'typeof', 'instanceof', 'delete', 'void', 'in', 'of', 'get', 'set', 'declare', 'module', 'namespace', 'package', 'require', 'as', 'is', 'keyof', 'infer', 'readonly', 'abstract', 'any', 'unknown', 'never', 'symbol', 'bigint', 'object', 'useState', 'useEffect', 'useContext', 'useReducer', 'useCallback', 'useMemo', 'useRef', 'useImperativeHandle', 'useLayoutEffect', 'useDebugValue'];
  const operators = ['=', '==', '===', '!=', '!==', '>', '<', '>=', '<=', '+', '-', '*', '/', '%', '++', '--', '&&', '||', '!', '&', '|', '^', '~', '<<', '>>', '>>>', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>=', '>>>=', '=>', '?', ':', '??', '?.'];
  const numbersRegex = /^\d+(\.\d+)?$/;

  return (
    <View className="bg-slate-950 p-6 sm:p-8 rounded-[40px] border border-slate-800 shadow-2xl overflow-hidden">
      {lines.map((line, idx) => (
        <View key={idx} className="flex-row items-center mb-1">
          <Text className="text-slate-800 font-mono text-[9px] sm:text-[10px] w-6 sm:w-8 mr-4 sm:mr-6 text-right select-none">{idx + 1}</Text>
          <Text className="flex-1 font-mono text-[11px] sm:text-sm leading-5 sm:leading-6">
            {line.split(' ').map((word, wIdx) => {
              const cleaned = word.replace(/[();,{}[\]]/g, '');
              const isKeyword = keywords.includes(cleaned);
              const isString = word.startsWith("'") || word.startsWith('"') || word.startsWith('`');
              const isLogic = operators.includes(word);
              const isNumber = numbersRegex.test(cleaned);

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
      ))}
    </View>
  );
};

export default function SnippetDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { light, medium, heavy, success } = useHaptics();
  const { snippets, deleteSnippet, toggleFavorite } = useSnippetStore();
  const [showToast, setShowToast] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const snippet = snippets.find(s => s.id === id);
  const isDesktop = width > 1024;
  const isTablet = width > 768 && width <= 1024;

  if (!snippet) return null;

  const handleDelete = () => {
    heavy();
    setIsDeleting(true);
  };

  const confirmDelete = () => {
    success();
    deleteSnippet(snippet.id);
    router.replace('/');
  };

  const cancelDelete = () => {
    light();
    setIsDeleting(false);
  };

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(snippet.code);
    success();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <Container 
      gradientColors={['#0F172A', '#020617']} 
      useMaxWidth={true} 
      scrollable={true}
      overlay={<Toast visible={showToast} message="Copied!" />}
    >
      <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`${isDesktop ? 'px-16' : isTablet ? 'px-10' : 'px-6'}`}>

        {/* Responsive Header Detail Bridge */}
        <View className="flex-row items-center justify-between mb-8 w-full">
          <TouchableOpacity
            onPress={() => router.replace('/')}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-900 border border-slate-800 rounded-xl sm:rounded-2xl items-center justify-center shadow-lg hover:border-slate-700 transition-all"
          >
            <ChevronLeft size={20} stroke="#F8FAFC" />
          </TouchableOpacity>

          <View className="items-center flex-1 px-4">
            <Text className="text-slate-50 font-outfitBold text-lg sm:text-2xl tracking-tighter text-center" numberOfLines={1}>{snippet.title}</Text>
            <View className="flex-row items-center mt-1">
              <View className="w-1.5 h-1.5 rounded-full mr-2 bg-amber-500 shadow-sm shadow-amber-500/40" />
              <Text className="text-slate-500 font-mono text-[8px] sm:text-[10px] uppercase tracking-[3px] font-bold">{snippet.language}</Text>
            </View>
          </View>

          <View className="flex-row items-center space-x-2 sm:space-x-4">
            <TouchableOpacity
              onPress={() => { light(); router.push(`/edit/${snippet.id}`); }}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-900 border border-slate-800 rounded-xl sm:rounded-2xl items-center justify-center shadow-lg hover:border-slate-700 transition-all"
            >
              <Edit3 size={18} stroke="#94A3B8" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => { light(); toggleFavorite(snippet.id); }}
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl items-center justify-center border transition-all
                  ${snippet.isFavorite ? 'bg-rose-500/10 border-rose-500/20' : 'bg-slate-900 border-slate-800 hover:border-rose-500/20'}`}
            >
              <Heart size={18} stroke={snippet.isFavorite ? "#F43F5E" : "#475569"} fill={snippet.isFavorite ? "#F43F5E" : "transparent"} />
            </TouchableOpacity>
          </View>
        </View>

        <View className={`${isDesktop ? 'flex-row space-x-12' : 'space-y-12'} flex-1 mt-10 items-start`}>

          {/* Sidebar: Snippet Intel (Responsive stack vs row) */}
          <View className={`${isDesktop ? 'w-1/4' : 'w-full'}`}>
            <MotiView
              from={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`bg-slate-900/40 p-6 sm:p-10 rounded-[48px] border border-slate-800/60 shadow-xl ${isDesktop ? 'space-y-12' : 'flex-row items-center justify-around'}`}
            >
              <View>
                <View className="flex-row items-center mb-2">
                  <Clock size={12} stroke="#475569" className="mr-2" />
                  <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest font-bold">Created</Text>
                </View>
                <Text className="text-slate-100 font-outfitSemi text-sm sm:text-lg">
                  {new Date(snippet.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                </Text>
              </View>

              {(isTablet || !isDesktop) && <View className="w-[1px] h-8 bg-slate-800 mx-4" />}

              <View className={isDesktop ? '' : 'flex-1 ml-4'}>
                <View className="flex-row items-center mb-3">
                  <Terminal size={12} stroke="#475569" className="mr-2" />
                  <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest font-bold">Tags</Text>
                </View>
                <View className="flex-row flex-wrap">
                  {snippet.tags.length > 0 ? snippet.tags.map(tag => (
                    <View key={tag} className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800/40 mr-2 mb-2">
                      <Text className="text-amber-500/60 font-inter text-[9px] font-bold uppercase tracking-tighter">{tag}</Text>
                    </View>
                  )) : (
                    <Text className="text-slate-700 font-inter text-[10px] italic">No tags</Text>
                  )}
                </View>
              </View>

              {isDesktop && (
                <View className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-3xl">
                  <Zap size={18} stroke="#F59E0B" className="mb-4" />
                  <Text className="text-slate-400 font-inter text-[11px] leading-5">
                    Ready to use. Copy the code below to use it in your project.
                  </Text>
                </View>
              )}
            </MotiView>
          </View>

          {/* Main Column: High Fidelity Code Block */}
          <View className="flex-1 pb-20">
            <MotiView from={{ opacity: 0, translateY: 20 }} animate={{ opacity: 1, translateY: 0 }}>
              <HighlightedCode code={snippet.code} language={snippet.language} />
            </MotiView>

            <AnimatePresence exitBeforeEnter>
              {isDeleting ? (
                <MotiView
                  key="confirm"
                  from={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex-row items-center space-x-4 mt-14 w-full"
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}
                >
                  <TouchableOpacity
                    onPress={confirmDelete}
                    className="flex-1 bg-rose-500 h-16 rounded-[32px] flex-row items-center justify-center shadow-2xl shadow-rose-500/40"
                  >
                    <Trash2 size={20} color="#FFFFFF" className="mr-3" />
                    <Text className="text-white font-outfitBold text-base sm:text-lg">Delete</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={cancelDelete}
                    className="w-1/3 bg-slate-900 border border-slate-800 h-16 rounded-[32px] items-center justify-center"
                  >
                    <Text className="text-slate-500 font-outfitSemi">Keep</Text>
                  </TouchableOpacity>
                </MotiView>
              ) : (
                <MotiView
                  key="normal"
                  from={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-row items-center space-x-4 mt-14 w-full"
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}
                >
                  <TouchableOpacity
                    onPress={() => { medium(); copyToClipboard(); }}
                    className="flex-1 bg-amber-500 h-16 rounded-[32px] flex-row items-center justify-center shadow-2xl shadow-amber-500/40"
                  >
                    <Copy size={20} color="#000000" className="mr-3" />
                    <Text className="text-slate-950 font-outfitBold text-base sm:text-lg text-center uppercase tracking-widest">Copy Code</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={handleDelete}
                    className="w-16 h-16 bg-rose-500/10 border border-rose-500/20 rounded-[32px] items-center justify-center hover:bg-rose-500/20 transition-all shadow-lg"
                  >
                    <Trash2 size={24} stroke="#F43F5E" />
                  </TouchableOpacity>
                </MotiView>
              )}
            </AnimatePresence>
          </View>
        </View>
      </View>
    </Container>
  );
}
