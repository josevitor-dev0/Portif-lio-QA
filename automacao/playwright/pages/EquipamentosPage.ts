import { Locator, Page } from '@playwright/test';

export class EquipamentosPage {
  readonly newButton: Locator;
  readonly name: Locator;
  readonly category: Locator;
  readonly dailyRate: Locator;
  readonly saveButton: Locator;
  readonly tableBody: Locator;

  constructor(private readonly page: Page) {
    this.newButton = page.locator('#openEquipmentCreate');
    this.name = page.locator('#equipmentName');
    this.category = page.locator('#equipmentFormCategory');
    this.dailyRate = page.locator('#equipmentDailyRate');
    this.saveButton = page.getByRole('button', { name: 'Salvar equipamento' });
    this.tableBody = page.locator('#equipmentTableBody');
  }

  async goto() {
    await this.page.goto('/equipamentos.html');
  }

  async openCreateForm() {
    await this.newButton.click();
  }

  async fillForm(data: { name?: string; category?: string; dailyRate?: string }) {
    if (data.name !== undefined) await this.name.fill(data.name);
    if (data.category) await this.category.selectOption(data.category);
    if (data.dailyRate !== undefined) await this.dailyRate.fill(data.dailyRate);
  }

  async save() {
    await this.saveButton.click();
  }

  /** O formulário usa validação nativa do HTML5 (sem novalidate). */
  async isFieldValid(field: Locator): Promise<boolean> {
    return field.evaluate((el) => (el as HTMLInputElement).validity.valid);
  }
}
