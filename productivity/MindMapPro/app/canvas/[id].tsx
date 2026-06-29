import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, TouchableOpacity, Dimensions, StyleSheet, TextInput, Modal } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Plus, Target, Zap, BrainCircuit, Share2, Activity, Trash2, Link, Edit2, X, Check, ZoomIn, ZoomOut, Maximize, Scan } from 'lucide-react-native';
import { useMindMapStore, Node } from '../../store/useMindMapStore';
import { Container } from '../../components/ui/Container';
import { useHaptics } from '../../hooks/useHaptics';
import Svg, { Path } from 'react-native-svg';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  runOnJS
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassCard } from '../../components/ui/GlassCard';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const GRID_SIZE = 40;

const NodeComponent = React.memo(({ node, onDrag, onPress, isActive, isLinkingSource, scaleFactor }: { 
  node: Node, 
  onDrag: (id: string, x: number, y: number) => void,
  onPress: (id: string) => void,
  isActive: boolean,
  isLinkingSource: boolean,
  scaleFactor: number
}) => {
  const isDragging = useSharedValue(false);
  
  const pan = Gesture.Pan()
    .onStart(() => {
      isDragging.value = true;
    })
    .onUpdate((event) => {
      onDrag(node.id, node.x + (event.translationX / scaleFactor), node.y + (event.translationY / scaleFactor));
    })
    .onEnd(() => {
      isDragging.value = false;
      const snappedX = Math.round(node.x / GRID_SIZE) * GRID_SIZE;
      const snappedY = Math.round(node.y / GRID_SIZE) * GRID_SIZE;
      runOnJS(onDrag)(node.id, snappedX, snappedY);
    });

  const tap = Gesture.Tap()
    .onEnd(() => {
      runOnJS(onPress)(node.id);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: withSpring(node.x) },
      { translateY: withSpring(node.y) },
      { scale: withSpring(isActive || isDragging.value ? 1.05 : 1) }
    ] as any,
    zIndex: isActive ? 100 : 10
  }));

  return (
    <GestureDetector gesture={Gesture.Race(pan, tap)}>
      <Animated.View 
        style={[animatedStyle, { position: 'absolute' }]}
      >
        <View 
          style={{ 
            borderColor: isLinkingSource ? '#4F46E5' : (isActive ? node.color : node.color + '20'), 
            shadowColor: node.color,
            borderWidth: isLinkingSource || isActive ? 2 : 1,
            paddingHorizontal: SCREEN_WIDTH > 768 ? 40 : 24,
            paddingVertical: SCREEN_WIDTH > 768 ? 24 : 16
          }}
          className="rounded-[32px] bg-white/90 shadow-xl items-center justify-center min-w-[120px]"
        >
          <View 
             style={{ backgroundColor: node.color }}
             className="absolute -top-1 -left-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm" 
          />
          <Text className="text-slate-900 font-outfitSemi text-md tracking-tight">{node.text}</Text>
        </View>
      </Animated.View>
    </GestureDetector>
  );
});

export default function InfiniteCanvas() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { maps, updateNode, addNode, deleteNode, addConnection } = useMindMapStore();
  const { light, medium, success, warning } = useHaptics();

  const currentMap = useMemo(() => maps.find((m) => m.id === id), [maps, id]);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editingNodeText, setEditingNodeText] = useState('');
  const [linkingFromId, setLinkingFromId] = useState<string | null>(null);

  // Infinite Navigation State
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);
  const savedOffsetX = useSharedValue(0);
  const savedOffsetY = useSharedValue(0);
  const canvasScale = useSharedValue(1);
  const savedScale = useSharedValue(1);

  const canvasPan = Gesture.Pan()
    .onUpdate((event) => {
      offsetX.value = savedOffsetX.value + event.translationX;
      offsetY.value = savedOffsetY.value + event.translationY;
    })
    .onEnd(() => {
      savedOffsetX.value = offsetX.value;
      savedOffsetY.value = offsetY.value;
    });

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      canvasScale.value = Math.max(0.2, Math.min(savedScale.value * event.scale, 3));
    })
    .onEnd(() => {
      savedScale.value = canvasScale.value;
    });

  const combinedGesture = Gesture.Simultaneous(canvasPan, pinchGesture);

  const animatedCanvasStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: offsetX.value },
      { translateY: offsetY.value },
      { scale: canvasScale.value }
    ] as any
  }));

  const handleFitView = useCallback(() => {
    if (!currentMap || currentMap.nodes.length === 0) return;
    medium();

    const padding = 100;
    let minX = currentMap.nodes[0].x;
    let maxX = currentMap.nodes[0].x;
    let minY = currentMap.nodes[0].y;
    let maxY = currentMap.nodes[0].y;

    currentMap.nodes.forEach(node => {
      minX = Math.min(minX, node.x);
      maxX = Math.max(maxX, node.x + 150);
      minY = Math.min(minY, node.y);
      maxY = Math.max(maxY, node.y + 60);
    });

    const contentWidth = maxX - minX + padding * 2;
    const contentHeight = maxY - minY + padding * 2;
    
    const scale = Math.min(
      SCREEN_WIDTH / contentWidth,
      SCREEN_HEIGHT / contentHeight,
      1
    );

    const targetScale = Math.max(0.3, scale);
    const targetX = (SCREEN_WIDTH / 2) - (minX + (maxX - minX) / 2) * targetScale;
    const targetY = (SCREEN_HEIGHT / 2) - (minY + (maxY - minY) / 2) * targetScale;

    canvasScale.value = withSpring(targetScale);
    savedScale.value = targetScale;
    offsetX.value = withSpring(targetX);
    offsetY.value = withSpring(targetY);
    savedOffsetX.value = targetX;
    savedOffsetY.value = targetY;
  }, [currentMap, medium, canvasScale, offsetX, offsetY]);

  const handleAddNode = useCallback(() => {
    if (!id) return;
    success();
    const jitterX = (Math.random() - 0.5) * 80;
    const jitterY = (Math.random() - 0.5) * 80;
    
    const centerX = (-offsetX.value / canvasScale.value) + (SCREEN_WIDTH/2 / canvasScale.value) - 75 + jitterX;
    const centerY = (-offsetY.value / canvasScale.value) + (SCREEN_HEIGHT/2 / canvasScale.value) - 35 + jitterY;
    
    const nodeId = addNode(id as string, centerX, centerY);
    setActiveNodeId(nodeId);
    setEditingNodeText('');
    setIsEditModalVisible(true);
  }, [id, addNode, success, offsetX.value, offsetY.value, canvasScale.value]);

  const handleNodeDrag = useCallback((nodeId: string, x: number, y: number) => {
    if (!id) return;
    updateNode(id as string, nodeId, { x, y });
  }, [id, updateNode]);

  const handleNodePress = useCallback((nodeId: string) => {
    light();
    if (linkingFromId) {
      if (linkingFromId !== nodeId) {
        addConnection(id as string, linkingFromId, nodeId);
        success();
      }
      setLinkingFromId(null);
    } else {
      setActiveNodeId(nodeId);
    }
  }, [id, light, success, linkingFromId, addConnection]);

  const handleZoom = (factor: number) => {
    light();
    canvasScale.value = withSpring(Math.max(0.2, Math.min(canvasScale.value * factor, 3)));
    savedScale.value = canvasScale.value;
  };

  const saveNodeEdit = () => {
    if (!activeNodeId || !editingNodeText.trim()) return;
    updateNode(id as string, activeNodeId, { text: editingNodeText });
    setIsEditModalVisible(false);
    success();
  };

  const handleDeleteActive = () => {
    if (!activeNodeId) return;
    warning();
    deleteNode(id as string, activeNodeId);
    setActiveNodeId(null);
  };

  if (!currentMap) return <Container><View /></Container>;

  const activeNode = currentMap.nodes.find(n => n.id === activeNodeId);

  return (
    <Container gradientColors={['#FFFFFF', '#F1F5F9']}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none" className="bg-dot-grid opacity-[0.1]" />

      <GestureDetector gesture={combinedGesture}>
        <Animated.View style={[{ flex: 1 }, animatedCanvasStyle]}>
          <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" pointerEvents="none">
            {currentMap.connections.filter((v, i, a) => a.findIndex(t => t.id === v.id) === i).map((conn, idx) => {
              const from = currentMap.nodes.find(n => n.id === conn.fromId);
              const to = currentMap.nodes.find(n => n.id === conn.toId);
              if (!from || !to) return null;
              
              const startX = from.x + 75;
              const startY = from.y + 35;
              const endX = to.x + 75;
              const endY = to.y + 35;

              const midX = (startX + endX) / 2;
              const path = `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;

              return (
                <Path 
                  key={`${conn.id}-${idx}`}
                  d={path}
                  stroke="#4F46E5"
                  strokeWidth={4 / canvasScale.value}
                  strokeOpacity="0.8"
                  fill="none"
                />
              );
            })}
          </Svg>

          {currentMap.nodes.map((node) => (
            <NodeComponent 
              key={node.id}
              node={node}
              isActive={activeNodeId === node.id}
              isLinkingSource={linkingFromId === node.id}
              onDrag={handleNodeDrag}
              onPress={handleNodePress}
              scaleFactor={canvasScale.value}
            />
          ))}
        </Animated.View>
      </GestureDetector>

      {/* Logic Interface Header */}
      <View 
        style={{ paddingTop: Math.max(insets.top, 24) + 10 }}
        className="absolute top-0 left-8 right-8 flex-row items-center justify-between"
      >
         <TouchableOpacity 
           onPress={() => { light(); router.back(); }}
           className="w-12 h-12 bg-white border border-slate-200 rounded-2xl items-center justify-center shadow-sm"
         >
           <ChevronLeft size={24} stroke="#0F172A" />
         </TouchableOpacity>
         
         <View className="bg-white border border-slate-200 px-6 py-3 rounded-2xl flex-row items-center shadow-sm">
            <BrainCircuit size={16} stroke="#4F46E5" />
            <Text className="text-slate-900 font-outfitSemi text-md ml-3 tracking-tight">{currentMap.title}</Text>
         </View>

         <TouchableOpacity className="w-12 h-12 bg-white border border-slate-200 rounded-2xl items-center justify-center shadow-sm">
           <Share2 size={20} stroke="#4F46E5" />
         </TouchableOpacity>
      </View>

      {/* Viewport Control Cluster */}
      <View className="absolute top-[120px] right-8">
         <View className="bg-white/90 border border-slate-200 p-1.5 rounded-2xl shadow-xl">
            <TouchableOpacity onPress={() => handleZoom(1.2)} className="w-11 h-11 items-center justify-center bg-slate-50 rounded-xl mb-1.5">
               <ZoomIn size={20} stroke="#4F46E5" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleZoom(0.8)} className="w-11 h-11 items-center justify-center bg-slate-50 rounded-xl mb-1.5">
               <ZoomOut size={20} stroke="#4F46E5" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleFitView} className="w-11 h-11 items-center justify-center bg-indigo-50 rounded-xl mb-1.5">
               <Scan size={20} stroke="#4F46E5" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { medium(); canvasScale.value = withSpring(1); offsetX.value = withSpring(0); offsetY.value = withSpring(0); }} className="w-11 h-11 items-center justify-center bg-slate-50 rounded-xl">
               <Maximize size={20} stroke="#0F172A" />
            </TouchableOpacity>
         </View>
      </View>

      {/* Floating Action Menu for Active Node */}
      {activeNodeId && activeNode && (
        <View 
          className="absolute bottom-32 left-8 right-8 flex-row justify-center"
        >
          <View className="bg-white/90 border border-slate-200 p-2 rounded-2xl flex-row items-center shadow-2xl">
            <TouchableOpacity 
              onPress={() => { setEditingNodeText(activeNode.text); setIsEditModalVisible(true); light(); }}
              className="w-12 h-12 items-center justify-center rounded-xl bg-slate-50 mr-2"
            >
              <Edit2 size={18} stroke="#4F46E5" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={() => { setLinkingFromId(activeNodeId); medium(); }}
              className={`w-12 h-12 items-center justify-center rounded-xl ${linkingFromId === activeNodeId ? 'bg-indigo-600' : 'bg-slate-50'} mr-2`}
            >
              <Link size={18} stroke={linkingFromId === activeNodeId ? "#FFFFFF" : "#4F46E5"} />
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={handleDeleteActive}
              className="w-12 h-12 items-center justify-center rounded-xl bg-red-50"
            >
              <Trash2 size={18} stroke="#EF4444" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Neural Controls Console */}
      <View className="absolute bottom-10 left-8 right-8 flex-row items-center justify-between">
         <TouchableOpacity 
           onPress={handleFitView}
           className="w-14 h-14 bg-white border border-slate-200 rounded-2xl items-center justify-center shadow-sm"
         >
           <Target size={24} stroke="#020617" />
         </TouchableOpacity>

         <View className="flex-row bg-white/80 p-2 rounded-[32px] border border-slate-100 shadow-xl">
            <TouchableOpacity 
              onPress={handleAddNode}
              className="h-12 bg-indigo-600 rounded-[28px] flex-row items-center px-8 shadow-lg shadow-indigo-500/20"
            >
              <Plus size={20} stroke="#FFFFFF" />
              <Text className="text-white font-outfitSemi ml-2 tracking-tight">Expand Neural Point</Text>
            </TouchableOpacity>
         </View>

         <TouchableOpacity className="w-14 h-14 bg-white border border-slate-200 rounded-2xl items-center justify-center shadow-sm">
           <Activity size={24} stroke="#10B981" />
         </TouchableOpacity>
      </View>

      {/* Node Editing Modal */}
      <Modal
        visible={isEditModalVisible}
        transparent
        animationType="fade"
      >
        <View className="flex-1 justify-center items-center px-8" style={{ backgroundColor: 'rgba(0,0,0,0.15)' }}>
          <GlassCard className="w-full max-w-sm p-8">
            <Text className="text-slate-400 font-mono text-[10px] uppercase tracking-widest mb-4">Edit Neural Node</Text>
            <View className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6">
              <TextInput 
                className="text-slate-900 font-outfitSemi text-lg"
                value={editingNodeText}
                onChangeText={setEditingNodeText}
                placeholder="Ex. Strategy Alpha"
                autoFocus
              />
            </View>
            <View className="flex-row items-center justify-end space-x-3">
              <TouchableOpacity 
                onPress={() => setIsEditModalVisible(false)}
                className="px-6 py-3 rounded-xl bg-slate-50"
              >
                <Text className="text-slate-500 font-outfitSemi">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={saveNodeEdit}
                className="px-6 py-3 rounded-xl bg-indigo-600 shadow-lg shadow-indigo-500/20"
              >
                <Text className="text-white font-outfitSemi">Deploy</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
        </View>
      </Modal>

      {linkingFromId && (
        <View className="absolute top-32 self-center bg-indigo-600 px-6 py-2 rounded-full shadow-lg">
           <Text className="text-white font-mono text-[10px] uppercase tracking-widest">Select Target Node to Connect</Text>
        </View>
      )}
    </Container>
  );
}
