import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

// Base dimensions (iPhone 12 dimensions as reference)
const baseWidth = 390;
const baseHeight = 844;

// Responsive scaling functions
export const scale = (size) => (width / baseWidth) * size;
export const verticalScale = (size) => (height / baseHeight) * size;
export const moderateScale = (size, factor = 0.5) => size + (scale(size) - size) * factor;

// Responsive breakpoints
export const breakpoints = {
  small: width < 360,
  medium: width >= 360 && width < 414,
  large: width >= 414 && width < 768,
  tablet: width >= 768,
};

// Device type detection
export const isTablet = width >= 768;
export const isPhone = width < 768;
export const isSmallPhone = width < 360;

// Platform specific adjustments
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

// Responsive spacing
export const spacing = {
  xs: moderateScale(4),
  sm: moderateScale(8),
  md: moderateScale(16),
  lg: moderateScale(24),
  xl: moderateScale(32),
  xxl: moderateScale(48),
};

// Responsive font sizes
export const fontSize = {
  xs: moderateScale(12),
  sm: moderateScale(14),
  base: moderateScale(16),
  lg: moderateScale(18),
  xl: moderateScale(20),
  xxl: moderateScale(24),
  xxxl: moderateScale(28),
  huge: moderateScale(32),
};

// Responsive dimensions
export const dimensions = {
  cardWidth: isTablet ? width * 0.3 : width * 0.45,
  cardHeight: verticalScale(120),
  buttonHeight: verticalScale(48),
  inputHeight: verticalScale(56),
  headerHeight: verticalScale(56),
  tabBarHeight: verticalScale(64),
  borderRadius: moderateScale(12),
  smallBorderRadius: moderateScale(8),
  largeBorderRadius: moderateScale(16),
};

// Responsive padding/margins
export const padding = {
  container: moderateScale(16),
  card: moderateScale(20),
  small: moderateScale(8),
  medium: moderateScale(12),
  large: moderateScale(16),
  xlarge: moderateScale(24),
};

export const margin = {
  container: moderateScale(16),
  card: moderateScale(20),
  small: moderateScale(8),
  medium: moderateScale(12),
  large: moderateScale(16),
  xlarge: moderateScale(24),
};

// Responsive icon sizes
export const iconSize = {
  xs: moderateScale(16),
  sm: moderateScale(20),
  md: moderateScale(24),
  lg: moderateScale(28),
  xl: moderateScale(32),
  xxl: moderateScale(36),
  xxxl: moderateScale(40),
};

// Layout utilities
export const layout = {
  // Flex layouts
  row: {
    flexDirection: 'row',
  },
  column: {
    flexDirection: 'column',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  spaceAround: {
    justifyContent: 'space-around',
  },
  spaceEvenly: {
    justifyContent: 'space-evenly',
  },
  
  // Position utilities
  absolute: {
    position: 'absolute',
  },
  relative: {
    position: 'relative',
  },
  
  // Shadow utilities
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: moderateScale(2),
    },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(4),
    elevation: moderateScale(3),
  },
  
  shadowLarge: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: moderateScale(4),
    },
    shadowOpacity: 0.15,
    shadowRadius: moderateScale(8),
    elevation: moderateScale(6),
  },
};

// Grid system
export const grid = {
  // Number of columns based on screen size
  columns: isTablet ? 4 : 2,
  
  // Column width calculation
  columnWidth: (spacing) => (width - padding.container * 2 - spacing * (grid.columns - 1)) / grid.columns,
  
  // Responsive number of items per row
  itemsPerRow: (itemWidth) => Math.floor((width - padding.container * 2) / itemWidth),
};

// Responsive animations
export const animations = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

// Device specific adjustments
export const device = {
  // Status bar height
  statusBarHeight: isIOS ? (height >= 844 ? 44 : 30) : 24,
  
  // Safe area insets (approximate)
  safeArea: {
    top: isIOS ? device.statusBarHeight : 0,
    bottom: isIOS ? (height >= 812 ? 34 : 20) : 0,
  },
  
  // Screen orientation
  isLandscape: width > height,
  isPortrait: height > width,
};

export default {
  scale,
  verticalScale,
  moderateScale,
  breakpoints,
  isTablet,
  isPhone,
  isSmallPhone,
  isIOS,
  isAndroid,
  spacing,
  fontSize,
  dimensions,
  padding,
  margin,
  iconSize,
  layout,
  grid,
  animations,
  device,
};
