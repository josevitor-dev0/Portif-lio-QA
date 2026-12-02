import { test, expect } from '@playwright/test';

const publicPages = [
  { id: 'TC-040', nome: 'Landing', path: '/' },
  { id: 'TC-041', nome: 'Cadastro', path: '/cadastro.html' },
  { id: 'TC-042', nome: 'Login', path: '/login.html' },
  { id: 'TC-043', nome: 'Esqueci a senha', path: '/esqueci-senha.html' },
];

test.describe('Responsividade (viewport mobile)', () => {
  for (const { id, nome, path } of publicPages) {
    test(`${id} - ${nome} sem rolagem horizontal no mobile`, async ({ page }) => {
      // BUG-01: esqueci-senha.html tem rolagem horizontal no mobile (reproduzido em 2026-12-02)
      test.fail(id === 'TC-043', 'BUG-01: overflow horizontal em esqueci-senha.html (ver documentos/relatorio-de-bugs.md)');
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const overflow = await page.evaluate(() => {
        const root = document.documentElement;
        return root.scrollWidth - root.clientWidth;
      });
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
