import coreWebVitals from 'eslint-config-next/core-web-vitals'
import typescript from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier'

const eslintConfig = [
  ...coreWebVitals,
  ...typescript,
  prettier,
  {
    ignores: ['.next/**', 'node_modules/**', 'src/app/(payload)/admin/importMap.js'],
  },
]

export default eslintConfig
