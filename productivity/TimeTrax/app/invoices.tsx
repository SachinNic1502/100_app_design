import { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, useWindowDimensions, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Receipt, Wallet, ArrowRight, Download, Clock, DollarSign, Briefcase } from 'lucide-react-native';
import { useTimeStore } from '../store/useTimeStore';
import { Container } from '../components/ui/Container';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useHaptics } from '../hooks/useHaptics';

export default function InvoiceHub() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { light, medium } = useHaptics();
  const { projects } = useTimeStore();

  const isDesktop = width > 1024;
  const isTablet = width > 768 && width <= 1024;

  const billingData = useMemo(() => {
    return projects.map(p => {
      const totalHours = p.totalTime / 3600;
      const rate = 50; // Mock rate $50/hr
      const estimatedValue = totalHours * rate;
      return { ...p, estimatedValue };
    });
  }, [projects]);

  const totalValue = billingData.reduce((acc: number, p: any) => acc + (p.estimatedValue || 0), 0);

  return (
    <Container gradientColors={['#0F172A', '#020617']} useMaxWidth={true}>
      <View style={{ paddingTop: insets.top + 20, flex: 1 }} className={`${isDesktop ? 'px-20' : 'px-6'}`}>
        
        {/* Header Responsive */}
        <View className="flex-row items-center justify-between mb-10">
           <TouchableOpacity 
             onPress={() => router.back()}
             className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-2xl items-center justify-center shadow-lg hover:bg-slate-800 transition-all"
           >
             <ChevronLeft size={24} stroke="#F8FAFC" />
           </TouchableOpacity>
           <View className="items-center">
             <Text className="text-slate-50 font-outfitBold text-2xl tracking-tighter">Invoices</Text>
             <Text className="text-slate-500 font-inter text-[10px] uppercase tracking-[4px] mt-1">Get paid for your time</Text>
           </View>
           <View className="w-12 h-12 items-center justify-center bg-sky-500/10 rounded-2xl border border-sky-500/20">
             <Receipt size={20} stroke="#38BDF8" />
           </View>
        </View>

        <View className={`${isDesktop ? 'flex-row space-x-12 flex-1 items-start' : 'flex-1'}`}>
           
           {/* Sidebar: Billing Summary on Desktop */}
           <View className={`${isDesktop ? 'w-1/3' : ''}`}>
              <MotiView 
                from={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`bg-emerald-500 p-8 rounded-[48px] mb-10 shadow-2xl shadow-emerald-500/30 relative overflow-hidden ${isDesktop ? 'py-12' : ''}`}
              >
                 <View className="absolute top-0 right-0 p-6 opacity-20">
                    <Wallet size={120} stroke="#FFFFFF" />
                 </View>
                 
                 <View className="mb-8">
                    <Text className="text-white/60 font-mono text-[10px] uppercase tracking-widest mb-2 font-bold">Unbilled Total</Text>
                    <Text className={`text-white font-outfitBold tracking-tighter mb-2 ${isDesktop ? 'text-7xl' : 'text-5xl'}`}>
                       ${totalValue.toFixed(2)}
                    </Text>
                    <Text className="text-white/80 font-inter text-sm font-medium">Estimated from {projects.length} domains</Text>
                 </View>

                 <View className="flex-row items-center space-x-4">
                    <View className="bg-white/20 px-4 py-2 rounded-2xl border border-white/30 flex-row items-center">
                       <DollarSign size={14} stroke="#FFFFFF" className="mr-2" />
                       <Text className="text-white font-mono text-[10px] font-bold uppercase tracking-widest">BILLABLE READY</Text>
                    </View>
                 </View>
                 
                 {isDesktop && (
                   <View className="mt-12 p-8 bg-black/10 border border-white/10 rounded-[40px]">
                      <Text className="text-white font-outfitSemi text-lg mb-4">Financial View</Text>
                      <Text className="text-white/70 font-inter text-sm leading-6">
                         All tracked time is automatically categorized by project. Tap "Bill" to generate a PDF summary for your clients.
                      </Text>
                   </View>
                 )}
              </MotiView>
           </View>

           {/* Main Column: Billable Work Grid */}
           <ScrollView showsVerticalScrollIndicator={false} className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
              <View className="flex-row items-center mb-8 px-2">
                 <Briefcase size={18} stroke="#38BDF8" className="mr-3" />
                 <Text className="text-slate-100 font-outfitSemi text-lg">Billable Work</Text>
              </View>

              <View className={`${isDesktop || isTablet ? 'flex-row flex-wrap justify-between' : 'space-y-4'}`}>
                 {billingData.map((proj: any, index: number) => (
                   <MotiView 
                     key={proj.id}
                     from={{ opacity: 0, translateY: 10 }}
                     animate={{ opacity: 1, translateY: 0 }}
                     transition={{ delay: index * 100 }}
                     style={isDesktop || isTablet ? { width: '48.5%', marginBottom: 20 } : { width: '100%', marginBottom: 16 }}
                     className="bg-slate-900/60 p-8 rounded-[40px] border border-slate-800/40 flex-row items-center justify-between hover:bg-slate-900 hover:border-slate-700 transition-all"
                   >
                      <View className="flex-row items-center flex-1">
                         <View style={{ backgroundColor: proj.color }} className="w-12 h-12 rounded-2xl items-center justify-center mr-5 shadow-lg shadow-sky-500/10">
                            <Clock size={20} stroke="#FFFFFF" />
                         </View>
                         <View className="flex-1">
                            <Text className={`text-slate-100 font-outfitBold leading-6 ${isDesktop ? 'text-2xl' : 'text-lg'}`} numberOfLines={1}>{proj.name}</Text>
                            <Text className="text-slate-500 font-mono text-[11px] mt-1 font-bold uppercase tracking-widest">{(proj.totalTime / 3600).toFixed(1)} hours</Text>
                         </View>
                      </View>
                      <View className="items-end ml-4">
                         <Text className="text-emerald-400 font-outfitBold text-2xl">${proj.estimatedValue.toFixed(0)}</Text>
                         <TouchableOpacity 
                           onPress={() => { medium(); Alert.alert('Processing', 'Invoice created for ' + proj.name); }}
                           className="mt-3 bg-slate-950 px-5 py-2 rounded-2xl border border-slate-800 flex-row items-center hover:bg-emerald-500 hover:border-emerald-400 group transition-all"
                         >
                            <Text className="text-slate-500 font-inter text-[10px] font-bold uppercase mr-2 group-hover:text-white">Bill</Text>
                            <ArrowRight size={12} stroke="#475569" className="group-hover:stroke-white" />
                         </TouchableOpacity>
                      </View>
                   </MotiView>
                 ))}
                 
                 {billingData.length === 0 && (
                   <View className="py-20 items-center justify-center bg-slate-900/30 rounded-[48px] border border-slate-800/40 border-dashed flex-1">
                      <Download size={48} stroke="#1E293B" className="mb-6" />
                      <Text className="text-slate-500 font-inter text-center px-10 leading-6 uppercase tracking-widest font-bold">
                         No billable events found. Start tracking to generate revenue.
                      </Text>
                   </View>
                 )}
              </View>

              {!isDesktop && (
                <View className="mt-10 p-8 bg-slate-900 border border-slate-800 rounded-[48px]">
                   <Text className="text-slate-100 font-outfitSemi text-lg mb-4">Past Documents</Text>
                   <View className="items-center justify-center py-10">
                      <Download size={32} stroke="#1E293B" className="mb-4" />
                      <Text className="text-slate-500 font-inter text-xs text-center px-10">
                         No generated documents found. Tap "Bill" to create your first report.
                      </Text>
                   </View>
                </View>
              )}
           </ScrollView>
        </View>
      </View>
    </Container>
  );
}
