import cloudflarePreset from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

// Bun 1.5.0 rejects the preset's option for this rule and then lints nothing: https://github.com/oven-sh/bun/issues/50852
const cloudflare = {
  ...cloudflarePreset,
  rules: { ...cloudflarePreset.rules, '@typescript-eslint/await-thenable': 'error' as const },
};

export default defineConfig({
  extends: [cloudflare],
  ignorePatterns: ['node_modules/**', 'dist/**'],
  overrides: [
    {
      files: ['bin/**/*.mjs'],
      env: { node: true },
      rules: {
        'no-console': 'off',
      },
    },
  ],
});
