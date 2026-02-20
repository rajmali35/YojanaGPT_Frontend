// Flat ESLint config for ESLint v9+ that reuses Next's config
let nextConfig
try {
  // eslint-config-next exposes configs under `.configs`
  const nextPkg = require('eslint-config-next')
  nextConfig = nextPkg && nextPkg.configs && nextPkg.configs['core-web-vitals']
} catch (e) {
  nextConfig = null
}

// Try to require optional plugins/parsers
let tsParser
let tsPlugin
let reactPlugin
try {
  tsParser = require('@typescript-eslint/parser')
} catch (e) {
  tsParser = null
}
try {
  tsPlugin = require('@typescript-eslint/eslint-plugin')
} catch (e) {
  tsPlugin = null
}
try {
  reactPlugin = require('eslint-plugin-react')
} catch (e) {
  reactPlugin = null
}

const base = {
  files: ['**/*.{js,cjs,mjs,jsx,ts,tsx}'],
  plugins: Object.assign({}, tsPlugin ? { '@typescript-eslint': tsPlugin } : {}, reactPlugin ? { react: reactPlugin } : {}),
  languageOptions: Object.assign(
    {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    tsParser ? { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } } : { parserOptions: { ecmaFeatures: { jsx: true } } }
  ),
  settings: reactPlugin ? { react: { version: 'detect' } } : {},
}

module.exports = [
  { ignores: ['.next/**', 'node_modules/**'] },
  ...(nextConfig ? [nextConfig] : []),
  base,
]
