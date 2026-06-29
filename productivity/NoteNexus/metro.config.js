const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Disable Hermes for web to fix persistent import.meta issues in development
if (config.resolver) {
  config.resolver.sourceExts.push('mjs');
}

module.exports = withNativeWind(config, { input: "./app/global.css" });

