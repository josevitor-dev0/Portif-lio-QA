import { Locator, Page } from '@playwright/test';

export class ClientesPage {
  readonly newButton: Locator;
  readonly personType: Locator;
  readonly email: Locator;
  readonly document: Locator;
  readonly name: Locator;
  readonly saveButton: Locator;
  readonly tableBody: Locator;

  constructor(private readonly page: Page) {
    // (ids confirmados no DOM do deploy)
    this.newButton = page.locator('#btnNovoCliente');
    this.personType = page.locator('#tipoPessoa');
    this.email = page.locator('#emailCliente');
    this.document = page.locator('#documentoCliente');
    this.name = page.locator('#nomeCliente');
    this.saveButton = page.locator('#salvarCliente');
    this.tableBody = page.locator('#clientesTableBody');
  }

  async goto() {
    await this.page.goto('/clientes.html');
  }

  async openCreateForm() {
    await this.newButton.click();
  }

  async fillForm(data: { name: string; document: string }) {
    await this.document.fill(data.document);
    await this.name.fill(data.name);
  }

  /** O formulário da tela exige endereço completo (observado no deploy). */
  async fillAddress() {
    await this.page.locator('#cepCliente').fill('01001-000');
    await this.page.locator('#logradouroCliente').fill('Rua de Teste');
    await this.page.locator('#numeroCliente').fill('100');
    await this.page.locator('#bairroCliente').fill('Centro');
    await this.page.locator('#cidadeCliente').fill('Sao Paulo');
    await this.page.locator('#estadoCliente').fill('SP');
  }

  async save() {
    await this.saveButton.click();
  }
}
