import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const baseURL = process.env.BASE_URL ?? 'https://gearrent-1.onrender.com';
process.env.BASE_URL = baseURL;
process.env.API_URL = process.env.API_URL ?? 'https://gearrent-eo3x.onrender.com';

export default defineConfig({
  testDir: './tests',
  globalSetup: './global-setup.ts',
  // Saídas dentro de /automacao (NÃO apontar para /evidencias: o Playwright limpa o outputDir)
  outputDir: '../test-results',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  retries: process.env.CI ? 2 : 0,
  // Poucos workers: cada worker cria uma base real no banco de produção
  workers: 1,
  reporter: [['html', { outputFolder: '../playwright-report', open: 'never' }], ['list']],
  use: {
    baseURL,
    actionTimeout: 30_000,
    navigationTimeout: 90_000, // cold start do Render
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'desktop-chrome',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: /(responsividade|api)\.spec\.ts/,
    },
    {
      name: 'api',
      testMatch: /api\.spec\.ts/,
    },
    {
      name: 'mobile',
      use: { ...devices['Pixel 5'] },
      testMatch: /responsividade\.spec\.ts/,
    },
  ],
});
