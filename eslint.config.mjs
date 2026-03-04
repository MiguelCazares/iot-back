/**
 * eslint.config.mjs — Configuración de ESLint para el proyecto (Flat Config).
 *
 * Aplica las siguientes capas de reglas en orden:
 *  1. Reglas recomendadas de ESLint base.
 *  2. Reglas recomendadas de TypeScript-ESLint con verificación de tipos.
 *  3. Integración de Prettier como regla de ESLint (errores de formato = errores de lint).
 *
 * Ejecutar con: pnpm lint
 */
// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    // Excluye este mismo archivo del análisis para evitar conflictos de parseo
    ignores: ['eslint.config.mjs'],
  },

  // Reglas JS recomendadas por ESLint (ej: no-unused-vars, no-undef)
  eslint.configs.recommended,

  // Reglas TypeScript con análisis de tipos estático (requiere tsconfig)
  ...tseslint.configs.recommendedTypeChecked,

  // Prettier integrado: los problemas de formato se reportan como errores de lint
  eslintPluginPrettierRecommended,

  {
    languageOptions: {
      // Declara variables globales de Node.js (process, __dirname, etc.) y Jest (describe, it, etc.)
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        // Usa el servicio de proyecto TypeScript para inferir el tsconfig correcto
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',          // Permite `any` (usado en payloads MQTT dinámicos)
      '@typescript-eslint/no-floating-promises': 'warn',    // Advierte sobre promesas sin await/catch
      '@typescript-eslint/no-unsafe-argument': 'warn',      // Advierte al pasar `any` a funciones tipadas
      'prettier/prettier': ['error', { endOfLine: 'auto' }], // Normaliza saltos de línea entre SO
    },
  },
);
