const { getDefaultConfig } = require('@expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add additional configuration for React Native 0.73+
config.resolver.alias = {
  ...config.resolver.alias,
  // Add any necessary aliases here
};

// Fix for TurboModule issues
config.transformer.getTransformOptions = async () => ({
  transform: {
    experimentalImportSupport: false,
    inlineRequires: true,
  },
});

module.exports = config;
