import antfu from "@antfu/eslint-config"

/** @type {import("@antfu/eslint-config").Rules} */
const sharedRules = {
  "antfu/if-newline": "off",
  "antfu/reasonable-newline": "off",
  "curly": ["error", "all"],
  "eqeqeq": ["error", "always"],
  "no-duplicate-imports": [
    "error",
    {
      allowSeparateTypeImports: true,
    },
  ],
  "no-empty": "error",
  "no-empty-function": "error",
  "no-unreachable": "error",
  "no-var": "error",
  "node/no-process-env": "error",
  "node/no-process-exit": "error",
  "node/prefer-global/process": "off",
  "perfectionist/sort-imports": "off",
  "prefer-const": "error",
  "style/arrow-parens": "off",
  "style/max-len": [
    "error",
    {
      code: 88,
    },
  ],
  "style/multiline-ternary": "off",
  "style/no-extra-semi": "error",
  "style/operator-linebreak": ["error", "after"],
  "style/quotes": "error",
  "ts/consistent-type-definitions": ["error", "type"],
  "ts/no-empty-function": "error",
  "ts/no-explicit-any": "error",
  "ts/no-unused-expressions": "off",
  "ts/no-unused-vars": [
    "error",
    {
      args: "all",
      vars: "all",
      caughtErrors: "all",
      argsIgnorePattern: "^$",
      varsIgnorePattern: "^$",
      caughtErrorsIgnorePattern: "^$",
    },
  ],
  "unicorn/filename-case": [
    "error",
    {
      case: "kebabCase",
      ignore: [
        "README.md",
        "LICENSE",
        "AGENTS.md",
        "CLAUDE.md",
      ],
    },
  ],
  "unused-imports/no-unused-imports": "error",
}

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
      rules: sharedRules,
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
