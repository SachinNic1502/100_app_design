import { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, useWindowDimensions, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Search, Code, Copy, Heart, Hash, Filter, ChevronRight, Zap, Sidebar, LayoutGrid, MoreVertical, Terminal } from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useSnippetStore } from '../store/useSnippetStore';
import * as Clipboard from 'expo-clipboard';
import { Toast } from '../components/ui/Toast';

// Simple Syntax Highlighter Logic For Preview
const HighlightedCode = ({ code, language }: { code: string, language: string }) => {
  const lines = code.split('\n');
  const keywords = ['import', 'const', 'export', 'function', 'return', 'class', 'from', 'if', 'else', 'for', 'while', 'let', 'var', 'async', 'await', 'use', 'try', 'catch', 'throw', 'interface', 'type', 'boolean', 'string', 'number', 'null', 'undefined', 'true', 'false', 'new', 'this', 'super', 'extends', 'implements', 'static', 'public', 'private', 'protected', 'enum', 'yield', 'debugger', 'typeof', 'instanceof', 'delete', 'void', 'in', 'of', 'get', 'set', 'declare', 'module', 'namespace', 'package', 'require', 'as', 'is', 'keyof', 'infer', 'readonly', 'abstract', 'any', 'unknown', 'never', 'symbol', 'bigint', 'object', 'useState', 'useEffect', 'useContext', 'useReducer', 'useCallback', 'useMemo', 'useRef', 'useImperativeHandle', 'useLayoutEffect', 'useDebugValue'];
  const operators = ['=', '==', '===', '!=', '!==', '>', '<', '>=', '<=', '+', '-', '*', '/', '%', '++', '--', '&&', '||', '!', '&', '|', '^', '~', '<<', '>>', '>>>', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>=', '>>>=', '=>', '?', ':', '??', '?.'];
  const numbersRegex = /^\d+(\.\d+)?$/;

  return (
    <View className="bg-slate-950 p-6 rounded-3xl border border-slate-800">
      {lines.slice(0, 4).map((line, idx) => (
        <View key={idx} className="flex-row overflow-hidden">
          <Text className="text-slate-700 font-mono text-[10px] w-6 mr-2 text-right">{idx + 1}</Text>
          <Text className="flex-1 font-mono text-xs" numberOfLines={1}>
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
      {lines.length > 4 && <Text className="text-slate-800 font-mono text-[10px] mt-2">... {lines.length - 4} more lines</Text>}
    </View>
  );
};

export default function SnippetDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { light, medium, heavy, success } = useHaptics();
  const { snippets, toggleFavorite } = useSnippetStore();
  
  const [search, setSearch] = useState('');
  const [activeLang, setActiveLang] = useState('All');
  const [showToast, setShowToast] = useState(false);
  const [isGridView, setIsGridView] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const isDesktop = width > 1024;
  const isTablet = width > 768 && width <= 1024;

  const languages = useMemo(() => ['All', ...Array.from(new Set(snippets.map(s => s.language)))], [snippets]);

  const filteredSnippets = useMemo(() => {
    return snippets.filter(s => {
      const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || 
                          s.code.toLowerCase().includes(search.toLowerCase());
      const matchLang = activeLang === 'All' || s.language.toLowerCase() === activeLang.toLowerCase();
      return matchSearch && matchLang;
    });
  }, [snippets, search, activeLang]);

  const copyToClipboard = async (code: string) => {
    await Clipboard.setStringAsync(code);
    success();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <Container 
      gradientColors={['#0F172A', '#020617']} 
      useMaxWidth={true}
      overlay={<Toast visible={showToast} message="Copied!" />}
    >
      <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`${isDesktop ? 'px-16' : isTablet ? 'px-10' : 'px-6'}`}>
        
        {/* Responsive Header Matrix */}
        <View className="flex-row items-center justify-between mb-8 w-full">
           <View className="flex-row items-center flex-shrink-1">
              <View className="w-10 h-10 bg-amber-500 rounded-xl items-center justify-center mr-4 shadow-xl shadow-amber-500/20">
                 <Terminal size={20} color="#FFFFFF" />
              </View>
              <View className="hidden sm:flex">
                 <Text className="text-slate-50 font-outfitBold text-2xl tracking-tighter">CodeSnippet</Text>
                 <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[3px]">My Code</Text>
              </View>
              <View className="sm:hidden">
                 <Text className="text-slate-50 font-outfitBold text-lg">CodeSnippet</Text>
              </View>
           </View>

            <View className="flex-row items-center space-x-3">
               {isDesktop && (
                  <TouchableOpacity 
                    onPress={() => { heavy(); router.push('/add'); }}
                    className="flex-row items-center bg-amber-500 px-6 h-12 rounded-2xl mr-4 shadow-xl shadow-amber-500/30"
                  >
                     <Plus size={18} color="#000000" className="mr-3" />
                     <Text className="text-slate-950 font-outfitBold text-sm">Add Snippet</Text>
                  </TouchableOpacity>
               )}
               
               <View className="flex-row items-center bg-slate-900 border border-slate-800 p-1.5 rounded-2xl">
                  <TouchableOpacity 
                    onPress={() => { light(); setIsGridView(!isGridView); }}
                    className={`w-10 h-10 items-center justify-center rounded-xl ${isGridView ? 'bg-slate-800 shadow-inner' : ''}`}
                  >
                     <LayoutGrid size={18} stroke={isGridView ? "#F59E0B" : "#94A3B8"} />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={() => { light(); setIsSidebarOpen(!isSidebarOpen); }}
                    className={`w-10 h-10 items-center justify-center rounded-xl ${isSidebarOpen ? 'bg-slate-800 shadow-inner' : ''}`}
                  >
                     <Sidebar size={18} stroke={isSidebarOpen ? "#F59E0B" : "#94A3B8"} />
                  </TouchableOpacity>
               </View>
            </View>
        </View>

        {/* Search Architecture */}
        <View className="relative mb-8">
           <View className="absolute left-6 top-1/2 -mt-2 z-10">
              <Search size={16} stroke="#475569" />
           </View>
           <TextInput 
             className="bg-slate-900/50 border border-slate-800 rounded-3xl h-16 pl-14 pr-6 text-slate-100 font-outfitSemi text-base focus:border-amber-500/40 focus:bg-slate-900"
             placeholder="Search by title, code or tags..."
             placeholderTextColor="#475569"
             value={search}
             onChangeText={setSearch}
           />
        </View>

        <View className="flex-row flex-1 relative">
           {/* Animated Sidebar (Managed Drawer) */}
           <AnimatePresence>
            {isSidebarOpen && (
              <MotiView 
                from={{ width: 0, opacity: 0, translateX: -20 }}
                animate={{ width: isDesktop ? 260 : isTablet ? 220 : width * 0.7, opacity: 1, translateX: 0 }}
                exit={{ width: 0, opacity: 0, translateX: -20 }}
                className={`${!isDesktop ? 'absolute top-0 bottom-0 left-0 z-50 rounded-r-[48px] shadow-2xl' : ''} bg-slate-900/40 border-r border-slate-800/60 overflow-hidden`}
              >
                <View className="p-8">
                  <Text className="text-slate-500 font-mono text-[10px] uppercase tracking-[4px] mb-8 font-bold">Languages</Text>
                  <ScrollView showsVerticalScrollIndicator={false}>
                    {languages.map(lang => (
                      <TouchableOpacity 
                        key={lang}
                        onPress={() => { light(); setActiveLang(lang); !isDesktop && setIsSidebarOpen(false); }}
                        className={`h-14 rounded-2xl px-6 flex-row items-center mb-3 transition-all
                          ${activeLang === lang ? 'bg-amber-500/10 border border-amber-500/20' : 'border border-transparent'}`}
                      >
                        <View className={`w-2 h-2 rounded-full mr-4 ${activeLang === lang ? 'bg-amber-500' : 'bg-slate-700'}`} />
                        <Text className={`font-outfitSemi text-sm tracking-tight ${activeLang === lang ? 'text-slate-100' : 'text-slate-500'}`}>{lang}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </MotiView>
            )}
          </AnimatePresence>

          {/* Main Content Activity */}
          <View className="flex-1">
            <ScrollView 
              showsVerticalScrollIndicator={false} 
              className="flex-1" 
              contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 4 }}
            >
               <View className="flex-row flex-wrap justify-between">
                  {filteredSnippets.map((snippet, idx) => (
                    <MotiView
                      key={snippet.id}
                      from={{ opacity: 0, scale: 0.95, translateY: 30 }}
                      animate={{ opacity: 1, scale: 1, translateY: 0 }}
                      transition={{ delay: idx * 80 }}
                      style={{ 
                        width: isGridView ? (width > 1280 ? '31.5%' : (width > 640 ? '48.5%' : '100%')) : '100%', 
                        marginBottom: isGridView ? 24 : 16 
                      }}
                    >
                       <TouchableOpacity 
                         onPress={() => { light(); router.push(`/${snippet.id}`); }}
                         activeOpacity={0.9}
                         className="bg-slate-900/30 p-1 rounded-[48px] border border-slate-800/40 overflow-hidden shadow-2xl transition-all"
                       >
                          <View className="p-8">
                             <View className="flex-row items-center justify-between mb-8">
                                <View className="flex-row items-center flex-1">
                                   <View className="bg-amber-500/10 p-3.5 rounded-2xl border border-amber-500/20 mr-4">
                                      <Code size={18} stroke="#F59E0B" />
                                   </View>
                                   <View className="flex-1">
                                      <Text className="text-slate-100 font-outfitBold text-lg leading-tight" numberOfLines={1}>{snippet.title}</Text>
                                      <View className="flex-row items-center mt-1">
                                         <Hash size={10} stroke="#475569" className="mr-1" />
                                         <Text className="text-slate-500 font-mono text-[9px] uppercase tracking-widest font-bold opacity-60">{snippet.language}</Text>
                                      </View>
                                   </View>
                                </View>
                                <TouchableOpacity 
                                  onPress={(e: any) => { e.stopPropagation(); light(); toggleFavorite(snippet.id); }}
                                  className="w-10 h-10 items-center justify-center rounded-xl bg-slate-950/50 border border-slate-800"
                                >
                                   <Heart size={18} stroke={snippet.isFavorite ? "#F43F5E" : "#475569"} fill={snippet.isFavorite ? "#F43F5E" : "transparent"} />
                                </TouchableOpacity>
                             </View>

                             <HighlightedCode code={snippet.code} language={snippet.language} />

                             <View className="flex-row items-center justify-between mt-8 pt-6 border-t border-slate-800/20">
                                <View className="flex-row items-center">
                                   {snippet.tags.slice(0, 2).map(tag => (
                                     <View key={tag} className="bg-slate-950 px-4 py-1.5 rounded-full border border-slate-800/40 mr-2">
                                        <Text className="text-slate-500 font-inter text-[9px] font-bold uppercase tracking-tighter">{tag}</Text>
                                     </View>
                                   ))}
                                </View>
                                <TouchableOpacity 
                                  onPress={(e: any) => { e.stopPropagation(); medium(); copyToClipboard(snippet.code); }}
                                  className="flex-row items-center bg-amber-500 px-6 h-12 rounded-2xl shadow-xl shadow-amber-500/30"
                                >
                                   <Copy size={16} color="#000000" className="mr-2" />
                                   <Text className="text-slate-950 font-outfitBold text-xs">Copy</Text>
                                </TouchableOpacity>
                             </View>
                          </View>
                       </TouchableOpacity>
                    </MotiView>
                  ))}

                  {filteredSnippets.length === 0 && (
                    <View className="py-32 items-center justify-center bg-slate-900/20 rounded-[64px] border border-slate-800/40 border-dashed w-full shadow-inner">
                       <Code size={56} stroke="#1E293B" className="mb-8" />
                       <Text className="text-slate-500 font-outfitSemi text-center px-16 leading-6 uppercase tracking-[3px] font-bold text-sm">
                          No Snippets Found
                       </Text>
                       <Text className="text-slate-700 font-inter text-center px-12 mt-2 text-xs">
                          Try a different search or add a new snippet.
                       </Text>
                    </View>
                  )}
               </View>
            </ScrollView>
          </View>
        </View>

        {/* Action Trigger Bridge */}
        <AnimatePresence>
          {!isDesktop && (
            <MotiView 
              from={{ translateY: 100, opacity: 0 }}
              animate={{ translateY: 0, opacity: 1 }}
              exit={{ translateY: 100, opacity: 0 }}
              className="absolute bottom-10 left-6 right-6"
            >
                <TouchableOpacity 
                  onPress={() => { heavy(); router.push('/add'); }}
                  className="bg-amber-500 h-20 rounded-[32px] flex-row items-center justify-center shadow-2xl shadow-amber-500/40 border border-amber-400/50"
                >
                   <Plus size={24} color="#000000" />
                   <Text className="text-slate-950 font-outfitBold text-lg ml-6">Add Snippet</Text>
                </TouchableOpacity>
            </MotiView>
          )}
        </AnimatePresence>

      </View>
    </Container>
  );
}
