import { APIRequestContext, Page, test as base } from '@playwright/test';
import { generateCpf, isoDate, uniqueEmail, uniqueName } from '../utils/generators';

export interface Account {
  email: string;
  password: string;
  token: string;
}

/** Cliente da API para preparar dados de teste (seed) já autenticado. */
export class ApiSeeder {
  constructor(private readonly api: APIRequestContext, private readonly token: string) {}

  private get headers() {
    return { Authorization: `Bearer ${this.token}` };
  }

  async createEquipment(name = uniqueName('Betoneira QA'), dailyRate = 150) {
    const response = await this.api.post('/api/equipamentos', {
      headers: this.headers,
      data: { nome: name, categoria: 'FERRAMENTA_ELETRICA', valorDiaria: dailyRate },
    });
    if (!response.ok()) throw new Error(`Falha ao criar equipamento: HTTP ${response.status()}`);
    const body = await response.json();
    return { id: body.id as number, name };
  }

  async createClient(name = uniqueName('Cliente QA')) {
    const response = await this.api.post('/api/clientes', {
      headers: this.headers,
      data: { nome: name, documento: generateCpf() },
    });
    if (!response.ok()) throw new Error(`Falha ao criar cliente: HTTP ${response.status()}`);
    const body = await response.json();
    return { id: body.id as number, name };
  }

  async createRental(clientId: number, equipmentIds: number[]) {
    const response = await this.api.post('/api/locacoes', {
      headers: this.headers,
      data: {
        clienteId: clientId,
        equipamentosIds: equipmentIds,
        dataRetirada: isoDate(0),
        dataPrevista: isoDate(3),
        tipoPagamento: 'PIX',
      },
    });
    if (!response.ok()) throw new Error(`Falha ao criar locação: HTTP ${response.status()}`);
    return response.json();
  }
}

type WorkerFixtures = { account: Account };
type TestFixtures = { authedPage: Page; seeder: ApiSeeder };

/**
 * `account` (por worker): cria UMA base nova via API (cadastro + login) e reaproveita nos testes,
 * para manter baixo o volume de cadastros no banco de produção.
 * `authedPage`: página já autenticada (token injetado em sessionStorage['gearrent_token']).
 */
export const test = base.extend<TestFixtures, WorkerFixtures>({
  account: [
    async ({ playwright }, use) => {
      const api = await playwright.request.newContext({ baseURL: process.env.API_URL });
      const email = uniqueEmail();
      const password = process.env.TEST_PASSWORD ?? 'QaTeste#2026';

      const signup = await api.post('/api/usuarios/cadastro', {
        data: {
          nome: 'QA',
          sobrenome: 'Automacao',
          cpf: generateCpf(),
          dataNascimento: '1990-01-15',
          email,
          senha: password,
        },
      });
      if (!signup.ok()) throw new Error(`Falha no cadastro via API: HTTP ${signup.status()}`);

      const login = await api.post('/api/auth/login', { data: { email, senha: password } });
      if (!login.ok()) throw new Error(`Falha no login via API: HTTP ${login.status()}`);
      const { token } = await login.json(); // LoginResponse: { mensagem, token }

      await api.dispose();
      await use({ email, password, token });
    },
    { scope: 'worker' },
  ],

  authedPage: async ({ page, context, account }, use) => {
    await context.addInitScript((token: string) => {
      window.sessionStorage.setItem('gearrent_token', token);
    }, account.token);
    await use(page);
  },

  seeder: async ({ playwright, account }, use) => {
    const api = await playwright.request.newContext({ baseURL: process.env.API_URL });
    await use(new ApiSeeder(api, account.token));
    await api.dispose();
  },
});

export { expect } from '@playwright/test';
