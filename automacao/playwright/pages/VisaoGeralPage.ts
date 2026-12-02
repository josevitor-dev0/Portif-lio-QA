import { Locator, Page } from '@playwright/test';

export class VisaoGeralPage {
  readonly main: Locator;
  readonly toggleFilters: Locator;
  readonly rentalStatusFilter: Locator;
  readonly applyFilters: Locator;
  readonly rentalsTableBody: Locator;

  constructor(private readonly page: Page) {
    this.main = page.locator('main');
    this.toggleFilters = page.locator('#toggleFiltros');
    this.rentalStatusFilter = page.locator('#filtroStatusLocacao');
    this.applyFilters = page.locator('#aplicarFiltros');
    this.rentalsTableBody = page.locator('#locacoesTableBody');
  }

  async goto() {
    await this.page.goto('/visao-geral.html');
  }

  async filterRentalsByStatus(status: string) {
    if (!(await this.rentalStatusFilter.isVisible())) await this.toggleFilters.click();
    await this.rentalStatusFilter.selectOption(status);
    await this.applyFilters.click();
  }
}
