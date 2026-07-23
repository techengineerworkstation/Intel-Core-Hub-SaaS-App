const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Handle pnpm symlinks
config.resolver.blockList = [
  /node_modules\/.*\/node_modules/,
];

// Allow symlinks
config.resolver.unstable_enableSymlinks = true;

// Watch additional directories
config.watchFolders = [
  path.resolve(__dirname, 'node_modules'),
];

module.exports = config;