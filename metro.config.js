const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const { transformer, resolver } = config;

resolver.assetExts.push('wasm');
resolver.sourceExts.push('wasm');

module.exports = config;
