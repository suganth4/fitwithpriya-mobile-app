// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);
const baseResolveRequest = config.resolver.resolveRequest;
const nativewindConfig = withNativewind(config);
const nativewindResolveRequest = nativewindConfig.resolver.resolveRequest;

nativewindConfig.transformer.babelTransformerPath =
  require.resolve("react-native-svg-transformer/expo");

nativewindConfig.resolver.assetExts =
  nativewindConfig.resolver.assetExts.filter((ext) => ext !== "svg");

nativewindConfig.resolver.sourceExts.push("svg");

nativewindConfig.resolver.resolveRequest = (context, moduleName, platform) => {
  // NativeWind's wrapper omits AssetRegistry, which expo-asset needs in SDK 58.
  if (
    moduleName === "react-native" &&
    platform !== "web" &&
    /[/\\]node_modules[/\\]expo-asset[/\\]/.test(context.originModulePath)
  ) {
    const resolveRequest = baseResolveRequest ?? context.resolveRequest;
    return resolveRequest(context, moduleName, platform);
  }

  return nativewindResolveRequest(context, moduleName, platform);
};

module.exports = nativewindConfig;
