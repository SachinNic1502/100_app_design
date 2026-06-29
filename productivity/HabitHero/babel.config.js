module.exports = {
  presets: [
    ['babel-preset-expo', { 
      jsxImportSource: 'nativewind',
      unstable_transformImportMeta: true 
    }]
  ],
  plugins: [
    ["module:react-native-dotenv"],
    "react-native-reanimated/plugin",
    "babel-plugin-transform-import-meta"
  ]


};