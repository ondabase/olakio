import antfu from "@antfu/eslint-config"

/**
 * antfu options (merged over the defaults)
 * @param {Parameters<typeof antfu>[0]} options
 *
 * extra flat configs appended after the shared ones
 * @param  {...Parameters<typeof antfu>[1]} userConfigs
 */
function defineConfig(options = {}, ...userConfigs) {
  const { ignores = [], ...rest } = options
  const defaultIgnores = [".cache/**", ".local/**", "node_modules/**"]
  return antfu(
    {
      type: "app",
      stylistic: {
        indent: 2,
        quotes: "double",
        semi: false,
      },
      gitignore: true,
      ...rest,
      ignores: typeof ignores === "function" ? originals => ignores([
        ...originals,
        ...defaultIgnores,
      ]) : [
        ...defaultIgnores,
        ...ignores,
      ],
    },
    {
      files: ["**/*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}"],
      rules: {
        "antfu/reasonable-newline": "off",
        "style/multiline-ternary": "off",
      },
    },
    {
      files: ["**/package.json"],
      rules: {
        "pnpm/json-enforce-catalog": "off",
      },
    },
    ...userConfigs,
  )
}

export { defineConfig }
