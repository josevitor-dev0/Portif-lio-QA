import { test, expect } from '../fixtures/gearrent';
import { EsqueciSenhaPage } from '../pages/EsqueciSenhaPage';
import { EquipamentosPage } from '../pages/EquipamentosPage';
import { ClientesPage } from '../pages/ClientesPage';
import { LocacoesPage } from '../pages/LocacoesPage';
import { VisaoGeralPage } from '../pages/VisaoGeralPage';
import { ConfiguracoesPage } from '../pages/ConfiguracoesPage';
import { generateCnpj, generateCpf, isoDate, uniqueName } from '../utils/generators';

test.describe('Recuperação de senha', () => {
  test('TC-013 - Exibir formulário de recuperação', async ({ page }) => {
    const recuperacao = new EsqueciSenhaPage(page);
    await recuperacao.goto();
    await expect(recuperacao.heading).toBeVisible();
    await expect(recuperacao.email).toBeVisible();
    await expect(recuperacao.submitButton).toBeVisible();
  });

  test('TC-014 - Enviar recuperação com e-mail vazio', async ({ page }) => {
    const recuperacao = new EsqueciSenhaPage(page);
    await recuperacao.goto();
    await recuperacao.submitButton.click();
    await expect(recuperacao.errorMessage).toHaveText('Por favor, informe o seu e-mail.');
  });
});

test.describe('Equipamentos - validações adicionais', () => {
  test('TC-017 - Rejeitar diária negativa', async ({ authedPage }) => {
    const equipamentos = new EquipamentosPage(authedPage);
    await equipamentos.goto();
    await equipamentos.openCreateForm();
    await equipamentos.fillForm({ name: uniqueName('Negativo QA'), category: 'FERRAMENTA_MANUAL', dailyRate: '-10' });
    await equipamentos.save();
    expect(await equipamentos.isFieldValid(equipamentos.dailyRate)).toBe(false);
    await expect(equipamentos.tableBody).not.toContainText('Negativo QA');
  });

  test('TC-019 - Rejeitar categoria não selecionada', async ({ authedPage }) => {
    const equipamentos = new EquipamentosPage(authedPage);
    await equipamentos.goto();
    await equipamentos.openCreateForm();
    await equipamentos.fillForm({ name: uniqueName('Sem Categoria QA'), dailyRate: '50' });
    await equipamentos.save();
    expect(await equipamentos.isFieldValid(equipamentos.category)).toBe(false);
    await expect(equipamentos.tableBody).not.toContainText('Sem Categoria QA');
  });

  test('TC-020 - Nome limitado a 150 caracteres', async ({ authedPage }) => {
    const equipamentos = new EquipamentosPage(authedPage);
    await equipamentos.goto();
    await equipamentos.openCreateForm();
    await equipamentos.name.fill('A'.repeat(151));
    await expect(equipamentos.name).toHaveValue('A'.repeat(150));
  });
});

test.describe('Clientes - cenários adicionais', () => {
  test('TC-023 - Cadastrar cliente com CNPJ válido', async ({ authedPage }) => {
    const clientes = new ClientesPage(authedPage);
    const name = uniqueName('Empresa QA');
    await clientes.goto();
    await clientes.openCreateForm();
    await clientes.personType.selectOption('PJ');
    await clientes.fillForm({ name, document: generateCnpj() });
    await clientes.fillAddress();
    await clientes.save();
    await expect(clientes.tableBody).toContainText(name);
  });

  test('TC-024 - Rejeitar e-mail com formato inválido', async ({ authedPage }) => {
    const clientes = new ClientesPage(authedPage);
    const name = uniqueName('Email Invalido QA');
    await clientes.goto();
    await clientes.openCreateForm();
    await clientes.fillForm({ name, document: generateCpf() });
    await clientes.email.fill('invalido');
    await clientes.fillAddress();
    await clientes.save();
    await expect(authedPage.getByText('Informe um endereço de e-mail válido.')).toBeVisible();
    await expect(clientes.tableBody).not.toContainText(name);
  });
});

test.describe('Locações - cenários adicionais', () => {
  test('TC-029 - Rejeitar locação sem cliente', async ({ authedPage, seeder }) => {
    const equipment = await seeder.createEquipment();
    const locacoes = new LocacoesPage(authedPage);
    await locacoes.goto();
    const rowsBefore = await locacoes.tableBody.locator('tr').count();
    await locacoes.openNewRental();
    await locacoes.selectEquipment(equipment.name);
    await locacoes.setDates(isoDate(0), isoDate(3));
    await locacoes.submit();
    // O deploy não exibe mensagem em #newRentalError: o envio é bloqueado e o diálogo permanece aberto.
    await expect(locacoes.dialog).toBeVisible();
    await expect(locacoes.tableBody.locator('tr')).toHaveCount(rowsBefore);
  });

  test('TC-039 - Mensagem de erro da locação é substituída em novo envio inválido', async ({ authedPage, seeder }) => {
    // BUG-02: #newRentalError concatena mensagens anteriores em vez de substituí-las (reproduzido em 2026-12-02)
    test.fail(true, 'BUG-02: acúmulo de mensagens de erro em #newRentalError (ver documentos/relatorio-de-bugs.md)');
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
    // Corrige a data e remove o equipamento: só a mensagem mais recente deve aparecer
    await locacoes.setDates(isoDate(0), isoDate(3));
    await locacoes.selectEquipment(equipment.name); // desmarca
    await locacoes.submit();
    await expect(locacoes.error).toHaveText('Selecione pelo menos um equipamento para criar a locação.');
  });
});

test.describe('Visão Geral', () => {
  test('TC-035 - Exibir indicadores e lista de locações', async ({ authedPage, seeder }) => {
    const client = await seeder.createClient();
    const equipment = await seeder.createEquipment();
    await seeder.createRental(client.id, [equipment.id]);
    const visaoGeral = new VisaoGeralPage(authedPage);
    await visaoGeral.goto();
    await expect(visaoGeral.main).toContainText('Total de Locações');
    await expect(visaoGeral.main).toContainText('Locações Em Andamento');
    await expect(visaoGeral.rentalsTableBody).toContainText(client.name);
  });

  test('TC-036 - Filtrar por status de locação', async ({ authedPage, seeder }) => {
    const client = await seeder.createClient();
    const equipment = await seeder.createEquipment();
    await seeder.createRental(client.id, [equipment.id]);
    const visaoGeral = new VisaoGeralPage(authedPage);
    await visaoGeral.goto();
    await expect(visaoGeral.rentalsTableBody).toContainText(client.name);
    await visaoGeral.filterRentalsByStatus('CANCELADA');
    await expect(visaoGeral.rentalsTableBody).not.toContainText(client.name);
    await visaoGeral.filterRentalsByStatus('EM_ANDAMENTO');
    await expect(visaoGeral.rentalsTableBody).toContainText(client.name);
  });
});

test.describe('Configurações', () => {
  test('TC-037 - Alternar entre as abas de configuração', async ({ authedPage }) => {
    const config = new ConfiguracoesPage(authedPage);
    await config.goto();
    await config.baseTab.click();
    await expect(config.baseDisplayName).toBeVisible();
    await config.profileTab.click();
    await expect(config.profileFirstName).toBeVisible();
    await config.operatorsTab.click();
    await expect(config.newOperatorButton).toBeVisible();
  });

  test('TC-038 - Atualizar nome de exibição da base', async ({ authedPage }) => {
    const config = new ConfiguracoesPage(authedPage);
    const name = uniqueName('Base QA');
    await config.goto();
    await config.baseTab.click();
    await config.fillBaseForm(name);
    await config.saveBaseButton.click();
    await expect(authedPage.getByText('Dados da base atualizados com sucesso.')).toBeVisible();
    await authedPage.reload();
    await config.baseTab.click();
    await expect(config.baseDisplayName).toHaveValue(name);
  });
});
