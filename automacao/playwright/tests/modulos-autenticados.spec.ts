import { test, expect } from '../fixtures/gearrent';
import { EquipamentosPage } from '../pages/EquipamentosPage';
import { ClientesPage } from '../pages/ClientesPage';
import { LocacoesPage } from '../pages/LocacoesPage';
import { generateCpf, isoDate, uniqueName } from '../utils/generators';

test.describe('Equipamentos', () => {
  test('TC-015 - Cadastrar equipamento válido', async ({ authedPage }) => {
    const equipamentos = new EquipamentosPage(authedPage);
    const name = uniqueName('Furadeira QA');
    await equipamentos.goto();
    await equipamentos.openCreateForm();
    await equipamentos.fillForm({ name, category: 'FERRAMENTA_ELETRICA', dailyRate: '80' });
    await equipamentos.save();
    await expect(equipamentos.tableBody).toContainText(name);
  });

  test('TC-016 - Rejeitar diária igual a zero', async ({ authedPage }) => {
    const equipamentos = new EquipamentosPage(authedPage);
    await equipamentos.goto();
    await equipamentos.openCreateForm();
    await equipamentos.fillForm({ name: uniqueName('Zero QA'), category: 'FERRAMENTA_ELETRICA', dailyRate: '0' });
    await equipamentos.save();
    expect(await equipamentos.isFieldValid(equipamentos.dailyRate)).toBe(false);
    await expect(equipamentos.tableBody).not.toContainText('Zero QA');
  });

  test('TC-018 - Rejeitar nome vazio', async ({ authedPage }) => {
    const equipamentos = new EquipamentosPage(authedPage);
    await equipamentos.goto();
    await equipamentos.openCreateForm();
    await equipamentos.fillForm({ category: 'FERRAMENTA_ELETRICA', dailyRate: '50' });
    await equipamentos.save();
    expect(await equipamentos.isFieldValid(equipamentos.name)).toBe(false);
  });
});

test.describe('Clientes', () => {
  test('TC-021 - Cadastrar cliente com CPF válido', async ({ authedPage }) => {
    const clientes = new ClientesPage(authedPage);
    const name = uniqueName('Cliente UI QA');
    await clientes.goto();
    await clientes.openCreateForm();
    await clientes.fillForm({ name, document: generateCpf() });
    await clientes.fillAddress();
    await clientes.save();
    await expect(clientes.tableBody).toContainText(name);
  });

  test('TC-022 - Rejeitar documento inválido', async ({ authedPage }) => {
    const clientes = new ClientesPage(authedPage);
    await clientes.goto();
    await clientes.openCreateForm();
    await clientes.fillForm({ name: uniqueName('Cliente Invalido QA'), document: '11111111111' });
    await clientes.save();
    await expect(authedPage.getByText('CPF inválido. Confira os dígitos.')).toBeVisible();
  });
});

test.describe('Locações', () => {
  test('TC-026 - Criar locação válida', async ({ authedPage, seeder }) => {
    const client = await seeder.createClient();
    const equipment = await seeder.createEquipment();
    const locacoes = new LocacoesPage(authedPage);
    await locacoes.goto();
    await locacoes.openNewRental();
    await locacoes.selectClient(client.id);
    await locacoes.selectEquipment(equipment.name);
    await locacoes.setDates(isoDate(0), isoDate(3));
    await locacoes.submit();
    await expect(locacoes.tableBody).toContainText(client.name);
  });

  test('TC-027 - Rejeitar data prevista igual ou anterior à retirada', async ({ authedPage, seeder }) => {
    const client = await seeder.createClient();
    const equipment = await seeder.createEquipment();
    const locacoes = new LocacoesPage(authedPage);
    await locacoes.goto();
    await locacoes.openNewRental();
    await locacoes.selectClient(client.id);
    await locacoes.selectEquipment(equipment.name);
    await locacoes.setDates(isoDate(2), isoDate(2));
    await locacoes.submit();
    await expect(locacoes.error).toContainText('A data prevista de devolução deve ser posterior à data de retirada.');
  });

  test('TC-028 - Rejeitar locação sem equipamento', async ({ authedPage, seeder }) => {
    const client = await seeder.createClient();
    const locacoes = new LocacoesPage(authedPage);
    await locacoes.goto();
    await locacoes.openNewRental();
    await locacoes.selectClient(client.id);
    await locacoes.setDates(isoDate(0), isoDate(3));
    await locacoes.submit();
    await expect(locacoes.error).toContainText('Selecione pelo menos um equipamento para criar a locação.');
  });

  test('TC-034 - Filtrar locações por status', async ({ authedPage, seeder }) => {
    const client = await seeder.createClient();
    const equipment = await seeder.createEquipment();
    await seeder.createRental(client.id, [equipment.id]);
    const locacoes = new LocacoesPage(authedPage);
    await locacoes.goto();
    await expect(locacoes.tableBody).toContainText(client.name);
    await locacoes.filterByStatus('Cancelada');
    await expect(locacoes.tableBody).not.toContainText(client.name);
    await locacoes.filterByStatus('Em andamento');
    await expect(locacoes.tableBody).toContainText(client.name);
  });
});
