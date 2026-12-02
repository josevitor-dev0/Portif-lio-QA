import { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly headline: Locator;
  readonly signUpLink: Locator;
  readonly loginLink: Locator;

  constructor(private readonly page: Page) {
    this.headline = page.getByRole('heading', { level: 1, name: 'Alugue o equipamento certo. Transforme a sua entrega.' });
    this.signUpLink = page.getByRole('link', { name: 'Cadastre-se', exact: true });
    this.loginLink = page.getByRole('link', { name: 'Login', exact: true });
  }

  async goto() {
    await this.page.goto('/');
  }
}
