import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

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
