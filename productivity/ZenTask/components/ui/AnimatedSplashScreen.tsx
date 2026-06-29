import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSequence, 
  withDelay,
  runOnJS,
  Easing
} from 'react-native-reanimated';
import { Layout } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

interface Props {
  onAnimationComplete: () => void;
}

export const AnimatedSplashScreen: React.FC<Props> = ({ onAnimationComplete }) => {
  const scale = useSharedValue(0.3);
  const opacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(20);
  const loadingProgress = useSharedValue(0);

  useEffect(() => {
    // Start animation sequence
    scale.value = withTiming(1, { 
      duration: 1000, 
      easing: Easing.out(Easing.back(1.5)) 
    });
    
    // Smooth loading progress simulation
    loadingProgress.value = withTiming(1, { 
      duration: 2000, 
      easing: Easing.inOut(Easing.quad) 
    });

    opacity.value = withTiming(1, { duration: 800 });
    
    // Delayed text entrance
    textOpacity.value = withDelay(
      400, 
      withTiming(1, { duration: 600 })
    );
    textTranslateY.value = withDelay(
      400, 
      withTiming(0, { duration: 600, easing: Easing.out(Easing.quad) })
    );

    // Fade out after a delay
    const totalDuration = 2800;
    const fadeOutDelay = 2200;

    opacity.value = withDelay(
      fadeOutDelay,
      withTiming(0, { duration: 500 }, (finished) => {
        if (finished) {
          runOnJS(onAnimationComplete)();
        }
      })
    );
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  const progressStyle = useAnimatedStyle(() => ({
    width: `${loadingProgress.value * 100}%`,
  }));

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, containerStyle]}>
        <Animated.View style={[styles.logoContainer, logoStyle]}>
          <View style={styles.iconCircle}>
            <Layout size={64} color="#3B82F6" strokeWidth={1.5} />
          </View>
        </Animated.View>
        
        <Animated.View style={[styles.textContainer, textStyle]}>
          <Animated.Text style={styles.title}>ZenTask</Animated.Text>
          <Animated.Text style={styles.subtitle}>Find your focus</Animated.Text>
          
          <View style={styles.progressContainer}>
            <Animated.View style={[styles.progressBar, progressStyle]} />
          </View>
        </Animated.View>
      </Animated.View>
      
      {/* Decorative background elements */}
      <View style={[styles.blob, styles.blob1]} />
      <View style={[styles.blob, styles.blob2]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    zIndex: 10,
  },
  logoContainer: {
    marginBottom: 24,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  textContainer: {
    alignItems: 'center',
    width: width * 0.6,
  },
  title: {
    fontSize: 42,
    color: '#F8FAFC',
    letterSpacing: 2,
    fontFamily: 'Outfit_700Bold',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 4,
    marginTop: 8,
  },
  progressContainer: {
    height: 3,
    width: '100%',
    backgroundColor: 'rgba(248, 250, 252, 0.1)',
    borderRadius: 2,
    marginTop: 24,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 2,
  },
  blob: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: (width * 0.8) / 2,
    opacity: 0.15,
  },
  blob1: {
    backgroundColor: '#3B82F6',
    top: -width * 0.2,
    right: -width * 0.2,
  },
  blob2: {
    backgroundColor: '#8B5CF6',
    bottom: -width * 0.2,
    left: -width * 0.2,
  },
});
