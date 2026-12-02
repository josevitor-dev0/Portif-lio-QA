import { Locator, Page } from '@playwright/test';

export class LocacoesPage {
  readonly openButton: Locator;
  readonly form: Locator;
  readonly dialog: Locator;
  readonly client: Locator;
  readonly equipmentList: Locator;
  readonly startDate: Locator;
  readonly dueDate: Locator;
  readonly paymentType: Locator;
  readonly submitButton: Locator;
  readonly error: Locator;
  readonly tableBody: Locator;
  readonly search: Locator;
  readonly statusFilter: Locator;

  constructor(private readonly page: Page) {
    this.openButton = page.locator('#openNewRental');
    this.form = page.locator('#newRentalForm');
    this.dialog = page.locator('#newRentalDialog');
    this.client = page.locator('#newRentalClient');
    this.equipmentList = page.locator('#availableEquipmentList');
    this.startDate = page.locator('#newRentalStart');
    this.dueDate = page.locator('#newRentalDue');
    this.paymentType = page.locator('#newRentalPaymentType');
    this.submitButton = page.locator('#submitNewRental');
    this.error = page.locator('#newRentalError');
    this.tableBody = page.locator('#rentalsTableBody');
    this.search = page.locator('#rentalSearch');
    this.statusFilter = page.locator('#rentalStatusFilter');
  }

  async goto() {
    await this.page.goto('/locacoes.html');
  }

  async openNewRental() {
    await this.openButton.click();
  }

  async selectClient(clientId: number) {
    await this.client.selectOption(String(clientId));
  }

  async selectEquipment(name: string) {
    await this.equipmentList.getByText(name).first().click();
  }

  async setDates(start: string, due: string) {
    await this.startDate.fill(start);
    await this.dueDate.fill(due);
  }

  /** O filtro de status só é aplicado ao clicar em "Aplicar" (#applyRentalFilters). */
  async filterByStatus(label: string) {
    await this.statusFilter.selectOption({ label });
    await this.page.locator('#applyRentalFilters').click();
  }

  async submit() {
    await this.submitButton.click();
  }
}
