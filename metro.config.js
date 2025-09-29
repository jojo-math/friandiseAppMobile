const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro'); // pour traduire les fichiers CSS
 
const config = getDefaultConfig(__dirname) // __dirname = repoertoire principal de l'app eg/ friandise-app
 
module.exports = withNativeWind(config, { input: './global.css' })