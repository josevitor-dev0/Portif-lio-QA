import { Locator, Page } from '@playwright/test';

export class EsqueciSenhaPage {
  readonly heading: Locator;
  readonly email: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Esqueci minha senha' });
    this.email = page.getByLabel('E-mail');
    this.submitButton = page.getByRole('button', { name: 'Enviar Instruções' });
    this.errorMessage = page.locator('#mensagemErro');
    this.successMessage = page.locator('#mensagemSucesso');
  }

  async goto() {
    await this.page.goto('/esqueci-senha.html');
  }
}
