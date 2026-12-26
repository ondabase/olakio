import { defineConfig } from "@olakio/eslint/base"

export default defineConfig({
  type: "app",
  typescript: {
    tsconfigPath: "tsconfig.json",
  },
  react: true,
  nextjs: true,
  ignores: [
    ".next/**",
    "next-env.d.ts",
  ],
})
