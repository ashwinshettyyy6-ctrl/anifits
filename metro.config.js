const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

if (!config.resolver.assetExts.includes('mesh')) {
  config.resolver.assetExts.push('mesh');
}

module.exports = config;
