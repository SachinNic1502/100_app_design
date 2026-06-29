const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Fix for React Native 0.83 / SDK 55 Web - Ensure modern ESM modules are resolved
if (config.resolver) {
  config.resolver.sourceExts = [...config.resolver.sourceExts, "mjs", "cjs"];
}

module.exports = withNativeWind(config, { input: "./app/global.css" });
