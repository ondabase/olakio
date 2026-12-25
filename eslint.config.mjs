import { defineConfig } from "@olakio/eslint/base"

export default defineConfig(
  {
    typescript: true,
    ignores: ["apps/**", "packages/**"],
  },
  {
    files: ["pnpm-workspace.yaml"],
    rules: {
      "pnpm/yaml-enforce-settings": "off",
    },
  },
)
