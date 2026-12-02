import { test, expect } from '../fixtures/gearrent';
import { HomePage } from '../pages/HomePage';
import { CadastroPage, SignUpData } from '../pages/CadastroPage';
import { LoginPage } from '../pages/LoginPage';
import { generateCpf, uniqueEmail } from '../utils/generators';

const PASSWORD = process.env.TEST_PASSWORD ?? 'QaTeste#2026';

function validSignUp(overrides: Partial<SignUpData> = {}): SignUpData {
  return {
    firstName: 'QA',
    lastName: 'Teste',
    birthDate: '1990-01-15',
    cpf: generateCpf(),
    email: uniqueEmail(),
    password: PASSWORD,
    passwordConfirmation: PASSWORD,
    ...overrides,
  };
}

test.describe('Página inicial', () => {
  test('TC-001 - Exibir título e headline da landing', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(page).toHaveTitle('GearRent | Locação Inteligente de Equipamentos');
    await expect(home.headline).toBeVisible();
  });

  test('TC-002 - Links "Cadastre-se" e "Login" levam às páginas corretas', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(home.signUpLink).toHaveAttribute('href', 'cadastro.html');
    await expect(home.loginLink).toHaveAttribute('href', 'login.html');
    await home.signUpLink.click();
    await expect(page).toHaveURL(/cadastro\.html$/);
    await page.goBack();
    await home.loginLink.click();
    await expect(page).toHaveURL(/login\.html$/);
  });
});

test.describe('Cadastro', () => {
  test('TC-003 - Enviar formulário vazio', async ({ page }) => {
    const cadastro = new CadastroPage(page);
    await cadastro.goto();
    await cadastro.submit();
    await expect(cadastro.errorMessage).toHaveText('Preencha todos os campos para concluir o cadastro.');
  });

  test('TC-004 - Rejeitar CPF inválido', async ({ page }) => {
    const cadastro = new CadastroPage(page);
    await cadastro.goto();
    await cadastro.fill(validSignUp({ cpf: '11111111111' }));
    await cadastro.submit();
    await expect(cadastro.errorMessage).toHaveText('Informe um CPF válido com 11 números.');
  });

  test('TC-005 - Rejeitar e-mail com formato inválido', async ({ page }) => {
    const cadastro = new CadastroPage(page);
    await cadastro.goto();
    await cadastro.fill(validSignUp({ email: 'email-invalido' }));
    await cadastro.submit();
    await expect(cadastro.errorMessage).toHaveText('O e-mail informado não parece correto. Exemplo: nome@email.com');
  });

  test('TC-006 - Rejeitar senha com menos de 6 caracteres', async ({ page }) => {
    const cadastro = new CadastroPage(page);
    await cadastro.goto();
    await cadastro.fill(validSignUp({ password: '12345', passwordConfirmation: '12345' }));
    await cadastro.submit();
    await expect(cadastro.errorMessage).toHaveText('A senha deve ter pelo menos 6 caracteres.');
  });

  test('TC-007 - Rejeitar confirmação de senha divergente', async ({ page }) => {
    const cadastro = new CadastroPage(page);
    await cadastro.goto();
    await cadastro.fill(validSignUp({ passwordConfirmation: `${PASSWORD}x` }));
    await cadastro.submit();
    await expect(cadastro.errorMessage).toHaveText('A senha e a confirmação de senha precisam ser iguais.');
  });

  test('TC-008 - Cadastrar base com dados válidos', async ({ page }) => {
    const cadastro = new CadastroPage(page);
    await cadastro.goto();
    await cadastro.fill(validSignUp());
    await cadastro.submit();
    await expect(cadastro.successMessage).toContainText('Cadastro realizado com sucesso!');
    await expect(page).toHaveURL(/login\.html$/);
  });
});

test.describe('Login', () => {
  test('TC-009 - Enviar login com campos vazios', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.submitButton.click();
    await expect(page.getByText('Informe seu e-mail e sua senha para continuar.')).toBeVisible();
  });

  test('TC-010 - Rejeitar credenciais inválidas', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(uniqueEmail('inexistente'), PASSWORD);
    await expect(page.getByText('E-mail ou senha incorretos.')).toBeVisible();
  });

  test('TC-011 - Login válido redireciona para a Visão Geral', async ({ page, account }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(account.email, account.password);
    await expect(page).toHaveURL(/visao-geral\.html/);
    const token = await page.evaluate(() => window.sessionStorage.getItem('gearrent_token'));
    expect(token).toBeTruthy();
  });

  test('TC-012 - Link "Esqueci minha senha" leva à recuperação', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.forgotPasswordLink.click();
    await expect(page).toHaveURL(/esqueci-senha\.html$/);
  });
});
