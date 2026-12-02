import { Locator, Page } from '@playwright/test';

export class ConfiguracoesPage {
  readonly operatorsTab: Locator;
  readonly baseTab: Locator;
  readonly profileTab: Locator;
  readonly newOperatorButton: Locator;
  readonly baseDisplayName: Locator;
  readonly saveBaseButton: Locator;
  readonly profileFirstName: Locator;

  constructor(private readonly page: Page) {
    this.operatorsTab = page.locator('#tabOperators');
    this.baseTab = page.locator('#tabBase');
    this.profileTab = page.locator('#tabProfile');
    this.newOperatorButton = page.locator('#openOperatorDialog');
    this.baseDisplayName = page.locator('#baseDisplayName');
    this.saveBaseButton = page.locator('#saveBaseButton');
    this.profileFirstName = page.locator('#profileFirstName');
  }

  async goto() {
    await this.page.goto('/configuracoes.html');
  }

  /** Aguarda o carregamento inicial da base e preenche todos os campos obrigatórios (CEP preenchido antes para evitar corrida com a busca automática). */
  async fillBaseForm(displayName: string) {
    await this.page.waitForFunction(() => (document.getElementById('baseDisplayName') as HTMLInputElement | null)?.value.length! > 0);
    const cepResponse = this.page.waitForResponse((r) => r.url().includes('/api/cep/'), { timeout: 10_000 }).catch(() => null);
    await this.page.locator('#basePostalCode').fill('01001-000');
    await cepResponse;
    await this.baseDisplayName.fill(displayName);
    await this.page.locator('#basePhone').fill('11999999999');
    await this.page.locator('#baseStreet').fill('Rua da Base QA');
    await this.page.locator('#baseAddressNumber').fill('100');
    await this.page.locator('#baseNeighborhood').fill('Centro');
    await this.page.locator('#baseCity').fill('Sao Paulo');
    await this.page.locator('#baseState').fill('SP');
  }
}
