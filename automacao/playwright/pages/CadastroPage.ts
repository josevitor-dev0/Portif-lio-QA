import { Locator, Page } from '@playwright/test';

export interface SignUpData {
  firstName: string;
  lastName: string;
  birthDate: string;
  cpf: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

export class CadastroPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly birthDate: Locator;
  readonly cpf: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly passwordConfirmation: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.getByLabel('Nome', { exact: true });
    this.lastName = page.getByLabel('Sobrenome');
    this.birthDate = page.getByLabel('Data de Nascimento');
    this.cpf = page.getByLabel('CPF');
    this.email = page.getByLabel('E-mail / Login');
    this.password = page.getByLabel('Senha', { exact: true });
    this.passwordConfirmation = page.getByLabel('Confirmação de Senha');
    this.submitButton = page.getByRole('button', { name: 'Cadastrar Minha Base' });
    this.errorMessage = page.locator('#mensagemErro');
    this.successMessage = page.locator('#mensagemSucesso');
  }

  async goto() {
    await this.page.goto('/cadastro.html');
  }

  async fill(data: SignUpData) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.birthDate.fill(data.birthDate);
    await this.cpf.fill(data.cpf);
    await this.email.fill(data.email);
    await this.password.fill(data.password);
    await this.passwordConfirmation.fill(data.passwordConfirmation);
  }

  async submit() {
    await this.submitButton.click();
  }
}
