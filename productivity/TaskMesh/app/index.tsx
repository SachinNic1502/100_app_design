import { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, useWindowDimensions, ScrollView, Animated, PanResponder, Alert, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { 
   Share2, Settings, Plus, Layers, 
  Trash2, ChevronUp, ChevronDown, Activity, 
  Cpu, Target, Brush, Briefcase, Info, X, Check
} from 'lucide-react-native';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { useHaptics } from '../hooks/useHaptics';
import { useMeshStore, MeshNode, MeshLink } from '../store/useMeshStore';
import Svg, { Line, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function MeshDashboard() {
   const router = useRouter();
   const insets = useSafeAreaInsets();
   const { width, height } = useWindowDimensions();
   const { light, medium, heavy, success } = useHaptics();
   const { nodes, links, selectedNodeId, setSelectedNode, addNode, updateNodePos, deleteNode } = useMeshStore();

   const updateNode = (id: string, updates: Partial<MeshNode>) => {
      useMeshStore.setState((state) => ({
         nodes: state.nodes.map((n) => n.id === id ? { ...n, ...updates } : n)
      }));
   };

   const categories = ['Strategic', 'Technical', 'Creative', 'Operational'];
   const statuses = ['Pending', 'Active', 'Blocked', 'Completed'];

   const [isDragging, setIsDragging] = useState(false);
   const [isDetailsVisible, setIsDetailsVisible] = useState(false);

   const selectedNode = nodes.find(n => n.id === selectedNodeId);

   const getCategoryIcon = (category: string) => {
      switch (category) {
         case 'Strategic': return <Target size={16} color="#F59E0B" />;
         case 'Technical': return <Cpu size={16} color="#818CF8" />;
         case 'Creative': return <Brush size={16} color="#EC4899" />;
         case 'Operational': return <Briefcase size={16} color="#10B981" />;
         default: return <Activity size={16} color="#94A3B8" />;
      }
   };

   const getStatusColor = (status: string) => {
      switch (status) {
         case 'Completed': return '#10B981';
         case 'Active': return '#818CF8';
         case 'Blocked': return '#F43F5E';
         default: return '#475569';
      }
   };

   const handleCanvasTap = () => {
      if (selectedNodeId) {
         light();
         setSelectedNode(null);
         setIsDetailsVisible(false);
      }
   };

   const handleNewNode = () => {
      medium();
      const newNode: MeshNode = {
         id: Math.random().toString(36).substring(7),
         label: 'New Task Node',
         category: 'Technical',
         status: 'Pending',
         x: width / 2,
         y: height / 3,
         priority: 2
      };
      addNode(newNode);
      setSelectedNode(newNode.id);
      setIsDetailsVisible(true);
   };

   return (
      <Container gradientColors={['#020617', '#0F1728']}>
         <View style={{ paddingTop: insets.top + 12, flex: 1 }} className="px-6">
            
            {/* Mesh Header Corridor */}
            <MotiView 
               from={{ opacity: 0, translateY: -20 }}
               animate={{ opacity: 1, translateY: 0 }}
               className="flex-row items-center justify-between mb-8 z-50"
            >
               <View>
                  <View className="flex-row items-center mb-1">
                     <Layers size={18} color="#818CF8" className="mr-2" />
                     <Text className="text-indigo-400 font-inter text-[10px] uppercase tracking-[4px]">TaskMesh Core</Text>
                  </View>
                  <Text className="text-slate-50 font-outfitBold text-3xl tracking-tighter">Suite Graph</Text>
               </View>
               <TouchableOpacity 
                  onPress={handleNewNode}
                  className="w-14 h-14 bg-indigo-500 rounded-[20px] items-center justify-center shadow-2xl shadow-indigo-500/40"
               >
                  <Plus size={28} color="#FFFFFF" strokeWidth={3} />
               </TouchableOpacity>
            </MotiView>

            {/* TaskMesh Force-Directed Canvas */}
            <TouchableOpacity 
               activeOpacity={1} 
               onPress={handleCanvasTap}
               className="flex-1 bg-slate-950/20 border border-slate-800/40 rounded-[48px] overflow-hidden relative"
            >
               {/* Dependency Links Mapping */}
               <Svg height="100%" width="100%" className="absolute inset-0">
                  <Defs>
                     <LinearGradient id="linkGradient" x1="0" y1="0" x2="1" y2="1">
                        <Stop offset="0" stopColor="#4F46E5" stopOpacity="0.2" />
                        <Stop offset="1" stopColor="#818CF8" stopOpacity="0.1" />
                     </LinearGradient>
                  </Defs>
                  {links.map((link, i) => {
                     const source = nodes.find(n => n.id === link.source);
                     const target = nodes.find(n => n.id === link.target);
                     if (!source || !target) return null;
                     return (
                        <Line
                           key={`${link.source}-${link.target}-${i}`}
                           x1={source.x + 40} // Center offset (node width is ~80)
                           y1={source.y + 40}
                           x2={target.x + 40}
                           y2={target.y + 40}
                           stroke="url(#linkGradient)"
                           strokeWidth="2"
                        />
                     );
                  })}
               </Svg>

               {/* Spatial Nodes Implementation */}
               {nodes.map((node) => (
                  <MotiView 
                     key={node.id}
                     from={{ scale: 0, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     transition={{ type: 'spring', damping: 15 }}
                     style={{ 
                        position: 'absolute', 
                        left: node.x, 
                        top: node.y 
                     }}
                  >
                     <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => { medium(); setSelectedNode(node.id); setIsDetailsVisible(true); }}
                        className={`w-20 h-20 rounded-[24px] items-center justify-center border ${selectedNodeId === node.id ? 'bg-indigo-500 border-indigo-400 shadow-2xl shadow-indigo-500/60 z-50' : 'bg-slate-900 border-slate-800 shadow-xl'}`}
                     >
                        <MotiView 
                           animate={{ scale: selectedNodeId === node.id ? [1, 1.1, 1] : 1 }}
                           transition={{ loop: true, duration: 2000 }}
                        >
                           {getCategoryIcon(node.category)}
                        </MotiView>
                        <View className="absolute -bottom-6 w-32 items-center">
                           <Text 
                              className={`font-inter text-[10px] text-center uppercase tracking-widest font-bold ${selectedNodeId === node.id ? 'text-indigo-400' : 'text-slate-500'}`}
                              numberOfLines={1}
                           >
                              {node.label}
                           </Text>
                        </View>
                        <View style={{ backgroundColor: getStatusColor(node.status) }} className="absolute -top-1 -right-1 w-3 h-3 rounded-full border border-slate-950" />
                     </TouchableOpacity>
                  </MotiView>
               ))}

               {/* Ambient Panning Guide */}
               <View className="absolute bottom-8 left-0 right-0 items-center opacity-30">
                  <Text className="text-slate-600 font-inter text-[10px] uppercase tracking-[6px]">Spatial Node Matrix Active</Text>
               </View>
            </TouchableOpacity>

            {/* Mesh Detail Drawer Profile */}
            <AnimatePresence>
               {isDetailsVisible && selectedNode && (
                  <MotiView
                     from={{ translateY: 400, opacity: 0 }}
                     animate={{ translateY: 0, opacity: 1 }}
                     exit={{ translateY: 400, opacity: 0 }}
                     className="absolute inset-x-0 bottom-0 bg-slate-900 border-t border-slate-700/60 rounded-t-[48px] p-8 shadow-3xl z-[100]"
                  >
                     <View className="flex-row items-center justify-between mb-10">
                        <View className="flex-row items-center flex-1 mr-4">
                           <View className="w-14 h-14 bg-indigo-500/10 rounded-2xl items-center justify-center mr-4 border border-indigo-500/20">
                              {getCategoryIcon(selectedNode.category)}
                           </View>
                           <View className="flex-1">
                              <TextInput 
                                 value={selectedNode.label}
                                 onChangeText={(txt) => updateNode(selectedNode.id, { label: txt })}
                                 placeholder="Node Label"
                                 placeholderTextColor="#475569"
                                 className="text-slate-50 font-outfitBold text-2xl h-10 px-0"
                              />
                              <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[4px] font-bold">Spatial Matrix Unit</Text>
                           </View>
                        </View>
                        <TouchableOpacity 
                           onPress={() => { heavy(); deleteNode(selectedNode.id); setIsDetailsVisible(false); }}
                           className="w-12 h-12 bg-rose-500/10 rounded-2xl items-center justify-center border border-rose-500/20"
                        >
                           <Trash2 size={20} color="#F43F5E" />
                        </TouchableOpacity>
                     </View>

                     <View className="mb-8">
                        <Text className="text-slate-600 font-inter text-[10px] uppercase tracking-widest font-bold mb-4 ml-2">Node Classification</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
                           {categories.map((cat) => (
                              <TouchableOpacity 
                                 key={cat}
                                 onPress={() => { light(); updateNode(selectedNode.id, { category: cat as any }); }}
                                 className={`px-6 py-3 rounded-2xl mr-3 border ${selectedNode.category === cat ? 'bg-indigo-500 border-indigo-400' : 'bg-slate-950 border-slate-800'}`}
                              >
                                 <Text className={`font-inter text-[10px] font-bold uppercase tracking-widest ${selectedNode.category === cat ? 'text-white' : 'text-slate-500'}`}>{cat}</Text>
                              </TouchableOpacity>
                           ))}
                        </ScrollView>
                     </View>

                     <View className="mb-10">
                        <Text className="text-slate-600 font-inter text-[10px] uppercase tracking-widest font-bold mb-4 ml-2">Execution Status</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
                           {statuses.map((stat) => (
                              <TouchableOpacity 
                                 key={stat}
                                 onPress={() => { light(); updateNode(selectedNode.id, { status: stat as any }); }}
                                 className={`px-6 py-3 rounded-2xl mr-3 border ${selectedNode.status === stat ? 'bg-slate-800 border-indigo-500/50' : 'bg-slate-950 border-slate-800'}`}
                              >
                                 <View className="flex-row items-center">
                                    <View style={{ backgroundColor: getStatusColor(stat) }} className="w-1.5 h-1.5 rounded-full mr-2" />
                                    <Text className="text-slate-400 font-inter text-[10px] font-bold uppercase tracking-widest">{stat}</Text>
                                 </View>
                              </TouchableOpacity>
                           ))}
                        </ScrollView>
                     </View>

                     <TouchableOpacity 
                        onPress={() => { success(); setIsDetailsVisible(false); }}
                        className="py-6 bg-indigo-500 rounded-[32px] items-center justify-center shadow-2xl shadow-indigo-500/40"
                     >
                        <View className="flex-row items-center">
                           <Check size={20} color="#FFFFFF" className="mr-2" strokeWidth={3} />
                           <Text className="text-white font-outfitBold text-lg">Commit to Mesh</Text>
                        </View>
                     </TouchableOpacity>

                     <View style={{ height: insets.bottom }} />
                  </MotiView>
               )}
            </AnimatePresence>

         </View>
      </Container>
   );
}
