import path from "node:path"
import { Config } from "@remotion/cli/config"
import { enableTailwind } from "@remotion/tailwind-v4"

Config.setEntryPoint("src/remotion/index.ts")

/** Lossless-ish frame pipeline — better for type and UI than default JPEG. */
Config.setVideoImageFormat("png")

/** High quality H.264 for social exports; tune CRF if file size matters. */
Config.setCodec("h264")
Config.setCrf(17)
Config.setX264Preset("medium")

Config.overrideWebpackConfig((config) => {
  const existing = config.resolve?.alias
  const aliasObj =
    existing && typeof existing === "object" && !Array.isArray(existing)
      ? { ...existing }
      : {}
  const withAlias = {
    ...config,
    resolve: {
      ...config.resolve,
      alias: {
        ...aliasObj,
        "@": path.resolve(process.cwd(), "src"),
      },
    },
  }
  return enableTailwind(withAlias)
})
