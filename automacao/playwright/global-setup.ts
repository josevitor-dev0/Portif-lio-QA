import { request, FullConfig } from '@playwright/test';

const MAX_WAIT_MS = 90_000;
const RETRY_DELAY_MS = 5_000;

async function wakeUp(label: string, url: string): Promise<void> {
  const context = await request.newContext();
  const start = Date.now();
  let lastError = 'sem resposta';
  try {
    while (Date.now() - start < MAX_WAIT_MS) {
      try {
        const response = await context.get(url, { timeout: 30_000 });
        if (response.ok()) {
          console.log(`[global-setup] ${label} pronto em ${Math.round((Date.now() - start) / 1000)}s`);
          return;
        }
        lastError = `HTTP ${response.status()}`;
      } catch (error) {
        lastError = (error as Error).message.split('\n')[0];
      }
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    }
    throw new Error(`[global-setup] ${label} não respondeu em ${MAX_WAIT_MS / 1000}s (${url}): ${lastError}`);
  } finally {
    await context.dispose();
  }
}

export default async function globalSetup(config: FullConfig): Promise<void> {
  const baseURL = config.projects[0].use.baseURL ?? process.env.BASE_URL!;
  const apiUrl = process.env.API_URL!;
  console.log('[global-setup] Acordando front e API (cold start pode levar de 30 a 60 s cada)...');
  await wakeUp('API', `${apiUrl}/api/health`);
  await wakeUp('Front-end', baseURL);
}
