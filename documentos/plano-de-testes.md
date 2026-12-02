# Plano de Testes — GearRent

**Responsável:** José Vitor Soares Santos (QA)
**Aplicação:** GearRent, de minha autoria. Este plano documenta como eu a testo.
**Front-end:** https://gearrent-1.onrender.com/ · **API:** https://gearrent-eo3x.onrender.com (base `/api`)

## 1. Objetivo

Verificar, por testes de caixa preta, se os fluxos principais do GearRent (cadastro, autenticação, Clientes, Equipamentos e Locações) funcionam conforme as regras de negócio, e manter regressão automatizada em Playwright.

## 2. Escopo

**Dentro do escopo:**
- Cadastro (criação de usuário administrador e de base)
- Login e redirecionamento
- Recuperação de senha (`esqueci-senha`, `redefinir-senha`)
- Clientes
- Equipamentos
- Locações
- Visão Geral
- Configurações (operadores, dados da base, perfil)
- Validações de formulário
- Responsividade (viewport mobile)
- API (login, cadastro, equipamentos e regras de locação), via Playwright `request`

**Fora do escopo:** testes de carga/desempenho, testes de segurança aprofundados, coleção Postman.

## 3. Estratégia

| Abordagem | Uso |
|---|---|
| Caixa preta | Validação por entradas e saídas visíveis, sem depender do código |
| Regressão | Suíte Playwright reexecutável a cada mudança |
| E2E | Fluxo cadastro → login → Equipamentos/Clientes → Locação |
| Exploratório | Sessões manuais por módulo, registradas como bugs ou casos novos |

Rastreabilidade: cada teste automatizado leva o ID `TC-xxx` no título (ver [casos-de-teste.md](casos-de-teste.md)). Defeitos vão para o [relatório de bugs](relatorio-de-bugs.md).

## 4. Ambiente

- **Navegadores:** Chromium (Desktop Chrome) e perfil mobile emulado; execução manual complementar [PREENCHER: navegadores/versões usados manualmente].
- **Hospedagem:** plano gratuito do Render, em **dois serviços** (front e API). Cada um pode ter *cold start* de **30 a 60 s**, somando até ~2 min na primeira requisição.
- **Aviso:** o primeiro teste de uma execução pode demorar por causa do cold start. A automação acorda os dois serviços antes de iniciar.
- **Não há ambiente de homologação:** os testes rodam contra o deploy público.

## 5. Critérios de entrada

- Front e API respondem (`GET /api/health` com status UP).
- Dependências instaladas e variáveis de ambiente definidas.
- Casos de teste do módulo revisados.

## 6. Critérios de saída

- Todos os casos de prioridade Alta executados.
- Nenhum bug de severidade Crítica/Alta aberto sem decisão registrada.
- Falhas conhecidas documentadas no relatório de bugs e marcadas com `test.fail()` na automação.

## 7. Riscos

| Risco | Mitigação |
|---|---|
| Cold start duplo (front + API) | `global-setup` com tentativas de até 90 s por serviço; timeouts ampliados |
| Cada cadastro grava uma base nova no banco de produção | Volume baixo de cadastros; CPFs válidos gerados, nunca de pessoas reais; e-mails `@example.com` |
| Ausência de homologação | Dados de teste identificáveis; nenhum teste de carga |
| Instabilidade do plano gratuito | Retries no CI; trace/vídeo em falha |
| Deploy pode divergir do código da `main` | Regras tiradas do código levam a marca [CONFIRMAR NO DEPLOY] até serem observadas |
