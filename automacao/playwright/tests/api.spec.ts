import { expect, test } from '../fixtures/gearrent';
import { generateCpf, isoDate, uniqueEmail } from '../utils/generators';

// Testes de API (Etapa 4): usam o `request` do Playwright, sem navegador.
// Contrato conferido em /v3/api-docs; status e mensagens observados no deploy em 2026-12-02.

const PASSWORD = process.env.TEST_PASSWORD ?? 'QaTeste#2026';

function signUpPayload(overrides: Record<string, unknown> = {}) {
  return {
    nome: 'QA',
    sobrenome: 'API',
    cpf: generateCpf(),
    dataNascimento: '1990-01-15',
    email: uniqueEmail(),
    senha: PASSWORD,
    ...overrides,
  };
}

test.describe('API - Saúde, cadastro e login', () => {
  test('TC-044 - API: health retorna UP', async ({ request }) => {
    const response = await request.get(`${process.env.API_URL}/api/health`);
    expect(response.status()).toBe(200);
    expect((await response.json()).status).toBe('UP');
  });

  test('TC-045 - API: login válido retorna token', async ({ request, account }) => {
    const response = await request.post(`${process.env.API_URL}/api/auth/login`, {
      data: { email: account.email, senha: account.password },
    });
    expect(response.status()).toBe(200);
    expect((await response.json()).token).toBeTruthy();
  });

  test('TC-046 - API: login com credenciais inválidas retorna 401', async ({ request }) => {
    const response = await request.post(`${process.env.API_URL}/api/auth/login`, {
      data: { email: uniqueEmail('inexistente'), senha: 'senha-errada' },
    });
    expect(response.status()).toBe(401);
    expect((await response.json()).mensagens).toContain('E-mail ou senha incorretos.');
  });

  test('TC-047 - API: login com campos vazios retorna 400', async ({ request }) => {
    const response = await request.post(`${process.env.API_URL}/api/auth/login`, {
      data: { email: '', senha: '' },
    });
    expect(response.status()).toBe(400);
  });

  test('TC-048 - API: cadastro com senha curta retorna 400', async ({ request }) => {
    const response = await request.post(`${process.env.API_URL}/api/usuarios/cadastro`, {
      data: signUpPayload({ senha: '123' }),
    });
    expect(response.status()).toBe(400);
    expect((await response.json()).mensagens).toContain('A senha deve conter no mínimo 6 caracteres.');
  });

  test('TC-049 - API: cadastro com CPF inválido retorna 400', async ({ request }) => {
    const response = await request.post(`${process.env.API_URL}/api/usuarios/cadastro`, {
      data: signUpPayload({ cpf: '11111111111' }),
    });
    expect(response.status()).toBe(400);
  });

  test('TC-050 - API: cadastro com e-mail já existente retorna 409', async ({ request, account }) => {
    const response = await request.post(`${process.env.API_URL}/api/usuarios/cadastro`, {
      data: signUpPayload({ email: account.email }),
    });
    expect(response.status()).toBe(409);
  });
});

test.describe('API - Equipamentos', () => {
  const auth = (token: string) => ({ Authorization: `Bearer ${token}` });
  const equipment = (overrides: Record<string, unknown> = {}) => ({
    nome: 'Equipamento API QA',
    categoria: 'FERRAMENTA_MANUAL',
    valorDiaria: 10,
    ...overrides,
  });

  test('TC-051 - API: equipamento sem token retorna 401', async ({ request }) => {
    const response = await request.post(`${process.env.API_URL}/api/equipamentos`, { data: equipment() });
    expect(response.status()).toBe(401);
  });

  test('TC-052 - API: cadastrar equipamento válido retorna 201', async ({ request, account }) => {
    const response = await request.post(`${process.env.API_URL}/api/equipamentos`, {
      headers: auth(account.token),
      data: equipment(),
    });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.id).toBeGreaterThan(0);
    expect(body.mensagem).toBe('Equipamento cadastrado com sucesso!');
  });

  for (const [id, title, value] of [
    ['TC-053', 'diária igual a zero', 0],
    ['TC-054', 'diária negativa', -5],
  ] as const) {
    test(`${id} - API: equipamento com ${title} retorna 400`, async ({ request, account }) => {
      const response = await request.post(`${process.env.API_URL}/api/equipamentos`, {
        headers: auth(account.token),
        data: equipment({ valorDiaria: value }),
      });
      expect(response.status()).toBe(400);
      expect((await response.json()).mensagens).toContain('O valor da diária precisa ser maior que zero.');
    });
  }

  test('TC-055 - API: equipamento sem nome retorna 400', async ({ request, account }) => {
    const response = await request.post(`${process.env.API_URL}/api/equipamentos`, {
      headers: auth(account.token),
      data: equipment({ nome: undefined }),
    });
    expect(response.status()).toBe(400);
    expect((await response.json()).mensagens).toContain('Por favor, informe o nome do equipamento.');
  });
});

test.describe('API - Regras de locação', () => {
  const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

  async function basePayload(seeder: any) {
    const client = await seeder.createClient();
    const equipment = await seeder.createEquipment();
    return {
      clienteId: client.id,
      equipamentosIds: [equipment.id],
      dataRetirada: isoDate(0),
      dataPrevista: isoDate(3),
      tipoPagamento: 'PIX',
    };
  }

  test('TC-056 - API: criar locação válida retorna 201 EM_ANDAMENTO', async ({ request, account, seeder }) => {
    const response = await request.post(`${process.env.API_URL}/api/locacoes`, {
      headers: auth(account.token),
      data: await basePayload(seeder),
    });
    expect(response.status()).toBe(201);
    expect((await response.json()).status).toBe('EM_ANDAMENTO');
  });

  test('TC-057 - API: data prevista igual à retirada retorna 422', async ({ request, account, seeder }) => {
    const response = await request.post(`${process.env.API_URL}/api/locacoes`, {
      headers: auth(account.token),
      data: { ...(await basePayload(seeder)), dataPrevista: isoDate(0) },
    });
    expect(response.status()).toBe(422);
    expect((await response.json()).mensagens).toContain(
      'A data de devolução prevista precisa ser depois da data de retirada.',
    );
  });

  test('TC-058 - API: locação sem equipamento retorna 400', async ({ request, account, seeder }) => {
    const response = await request.post(`${process.env.API_URL}/api/locacoes`, {
      headers: auth(account.token),
      data: { ...(await basePayload(seeder)), equipamentosIds: [] },
    });
    expect(response.status()).toBe(400);
    expect((await response.json()).mensagens).toContain('Escolha pelo menos um equipamento.');
  });

  test('TC-059 - API: desconto negativo retorna 400', async ({ request, account, seeder }) => {
    const response = await request.post(`${process.env.API_URL}/api/locacoes`, {
      headers: auth(account.token),
      data: { ...(await basePayload(seeder)), valorDesconto: -1 },
    });
    expect(response.status()).toBe(400);
    expect((await response.json()).mensagens).toContain('O desconto não pode ser negativo.');
  });

  test('TC-060 - API: desconto maior que as diárias retorna 422', async ({ request, account, seeder }) => {
    const response = await request.post(`${process.env.API_URL}/api/locacoes`, {
      headers: auth(account.token),
      data: { ...(await basePayload(seeder)), valorDesconto: 99999 },
    });
    expect(response.status()).toBe(422);
    expect((await response.json()).mensagens).toContain('O desconto não pode ser maior que o valor das diárias.');
  });

  test('TC-061 - API: cliente inexistente retorna 404', async ({ request, account, seeder }) => {
    const response = await request.post(`${process.env.API_URL}/api/locacoes`, {
      headers: auth(account.token),
      data: { ...(await basePayload(seeder)), clienteId: 99999999 },
    });
    expect(response.status()).toBe(404);
  });

  test('TC-062 - API: equipamento já alugado retorna 409', async ({ request, account, seeder }) => {
    const payload = await basePayload(seeder);
    const first = await request.post(`${process.env.API_URL}/api/locacoes`, { headers: auth(account.token), data: payload });
    expect(first.status()).toBe(201);
    const second = await request.post(`${process.env.API_URL}/api/locacoes`, { headers: auth(account.token), data: payload });
    expect(second.status()).toBe(409);
  });
});

test.describe('API - Regras adicionais (clientes e ciclo da locação)', () => {
  const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

  test('TC-025 - Reativar cliente excluído ao recadastrar o mesmo documento', async ({ request, account }) => {
    const document = generateCpf();
    const created = await request.post(`${process.env.API_URL}/api/clientes`, {
      headers: auth(account.token),
      data: { nome: 'Cliente Reativacao QA', documento: document },
    });
    expect(created.status()).toBe(201);
    const { id } = await created.json();
    const removed = await request.delete(`${process.env.API_URL}/api/clientes/${id}`, { headers: auth(account.token) });
    expect(removed.status()).toBe(200);
    const again = await request.post(`${process.env.API_URL}/api/clientes`, {
      headers: auth(account.token),
      data: { nome: 'Cliente Reativacao QA 2', documento: document },
    });
    expect(again.status()).toBe(201);
    const body = await again.json();
    expect(body.id).toBe(id);
    expect(body.mensagem).toContain('já existia e foi reativado');
  });

  test('TC-030 - Rejeitar locação para cliente inativo', async ({ request, account, seeder }) => {
    const client = await seeder.createClient();
    const equipment = await seeder.createEquipment();
    await request.delete(`${process.env.API_URL}/api/clientes/${client.id}`, { headers: auth(account.token) });
    const response = await request.post(`${process.env.API_URL}/api/locacoes`, {
      headers: auth(account.token),
      data: { clienteId: client.id, equipamentosIds: [equipment.id], dataRetirada: isoDate(0), dataPrevista: isoDate(2) },
    });
    expect(response.status()).toBe(422);
    expect((await response.json()).mensagens).toContain('Este cliente está inativo. Reative o cadastro antes de criar uma locação.');
  });

  test('TC-032 - Rejeitar devolução com data futura (e anterior à retirada)', async ({ request, account, seeder }) => {
    const client = await seeder.createClient();
    const equipment = await seeder.createEquipment();
    const rental = await seeder.createRental(client.id, [equipment.id]);
    const future = await request.patch(`${process.env.API_URL}/api/locacoes/${rental.id}/devolucao`, {
      headers: auth(account.token),
      data: { dataDevolucao: isoDate(5) },
    });
    expect(future.status()).toBe(400);
    expect((await future.json()).mensagens).toContain('A data de devolução não pode ser no futuro.');
    const before = await request.patch(`${process.env.API_URL}/api/locacoes/${rental.id}/devolucao`, {
      headers: auth(account.token),
      data: { dataDevolucao: isoDate(-3) },
    });
    expect(before.status()).toBe(422);
    expect((await before.json()).mensagens).toContain('A data de devolução não pode ser anterior à data de retirada.');
  });

  test('TC-033 - Rejeitar cancelamento fora da regra', async ({ request, account, seeder }) => {
    // Retirada já passou: cancelamento recusado
    const client = await seeder.createClient();
    const equipment = await seeder.createEquipment();
    const retro = await request.post(`${process.env.API_URL}/api/locacoes`, {
      headers: auth(account.token),
      data: { clienteId: client.id, equipamentosIds: [equipment.id], dataRetirada: isoDate(-2), dataPrevista: isoDate(3) },
    });
    expect(retro.status()).toBe(201);
    const { id } = await retro.json();
    const cancel = await request.patch(`${process.env.API_URL}/api/locacoes/${id}/cancelamento`, { headers: auth(account.token) });
    expect(cancel.status()).toBe(422);
    expect((await cancel.json()).mensagens).toContain('Não é possível cancelar a locação depois que a data de retirada chegou.');
    // Locação concluída (estado final): cancelamento recusado
    const done = await request.patch(`${process.env.API_URL}/api/locacoes/${id}/devolucao`, {
      headers: auth(account.token),
      data: { dataDevolucao: isoDate(0) },
    });
    expect(done.status()).toBe(200);
    const cancelDone = await request.patch(`${process.env.API_URL}/api/locacoes/${id}/cancelamento`, { headers: auth(account.token) });
    expect(cancelDone.status()).toBe(422);
    expect((await cancelDone.json()).mensagens).toContain('Só é possível cancelar uma locação que ainda está em andamento.');
  });
});
