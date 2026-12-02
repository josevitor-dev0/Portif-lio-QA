# Portfólio de QA — José Vitor Soares Santos

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![BDD Gherkin](https://img.shields.io/badge/BDD-Gherkin%20pt--BR-green)
![API Testing](https://img.shields.io/badge/API%20Testing-Playwright%20request-blue)
[![Playwright CI](https://github.com/josevitor-dev0/Portif-lio-QA/actions/workflows/playwright.yml/badge.svg)](https://github.com/josevitor-dev0/Portif-lio-QA/actions/workflows/playwright.yml)

> **Transparência:** o **GearRent** é uma aplicação de **minha autoria**. Este repositório documenta **como eu testo** a aplicação: planejamento, casos de teste, relatório de bugs e automação. Não é uma auditoria de produto de terceiros.

## Apresentação

Sou **QA Tester e Analista de Suporte Técnico**, com 6 meses de experiência prática na Auditus. Minha especialidade são testes de caixa preta, E2E e exploratórios, e automação de UI.

**Stack:** Playwright (Node.js + TypeScript), VS Code, Antigravity CLI, Git/GitHub e noções de CI/CD.

## Serviços como QA freelancer

- Testes de caixa preta, E2E e exploratórios em aplicações web
- Automação de UI com Playwright + TypeScript (Page Object Model)
- Testes de API com o `request` do Playwright, a partir do Swagger
- Documentação para times técnicos e gestão: checklist executivo e BDD Gherkin em português
- Bug reports objetivos: ID, título, severidade/prioridade, ambiente, feature, passos, obtido vs. esperado, impacto e evidências

## Metodologia

Cada módulo tem duas visões em [casos-de-teste.md](documentos/casos-de-teste.md):

- **Visão Executiva:** checklist para gestão, com ID, tipo, prioridade e status (`[ ]` pendente, `[x]` passou, `[!]` falhou).
- **Visão Técnica:** Gherkin em português para precisão técnica. O Gherkin é documentação e não é executado; a rastreabilidade com a automação é feita pelo ID `TC-xxx` no título de cada teste.

Regras ainda não observadas no deploy ficam marcadas com **[CONFIRMAR NO DEPLOY]**. Falhas conhecidas na automação usam `test.fail()` com o ID do bug.

## Soft skills

Análise crítica · adaptabilidade · comunicação transparente (alinhamento constante sobre regras de negócio) · organização · aprendizado contínuo na prática.

## O alvo: GearRent

Sistema de locação de equipamentos (multi-tenant: cada cadastro cria um administrador e uma base nova).

- Front-end: https://gearrent-1.onrender.com/
- API: https://gearrent-eo3x.onrender.com (base `/api`)
- Código-fonte: https://github.com/josevitor-dev0/gearRent

## Como navegar pelo repositório

| Caminho | Conteúdo |
|---|---|
| [documentos/plano-de-testes.md](documentos/plano-de-testes.md) | Objetivo, escopo, estratégia, ambiente, critérios e riscos |
| [documentos/casos-de-teste.md](documentos/casos-de-teste.md) | Casos `TC-001` a `TC-062` (UI e API) (visão executiva e Gherkin) |
| [documentos/relatorio-de-bugs.md](documentos/relatorio-de-bugs.md) | Template e bugs reproduzidos (BUG-01 e BUG-02) |
| [automacao/](automacao/package.json) | Projeto Playwright + TypeScript (POM) |
| [evidencias/README.md](evidencias/README.md) | Padrão de nomes das evidências |
| [.github/workflows/playwright.yml](.github/workflows/playwright.yml) | Pipeline manual (`workflow_dispatch`) |

## Como instalar e rodar

Requisitos: Node.js 20+ e Git. Comandos em PowerShell (Windows); no Linux/macOS os comandos `npm`/`npx` são os mesmos, e só a cópia do `.env` muda.

```powershell
cd automacao
npm ci
npx playwright install chromium
npm test
```

Outros scripts: `npm run test:headed`, `npm run test:ui` e `npm run report` (abre o relatório HTML).

**Variáveis de ambiente (opcional):**

```powershell
Copy-Item .env.example .env      # Linux/macOS: cp .env.example .env
```

Edite o `.env`: `BASE_URL`, `API_URL` e `TEST_PASSWORD` (veja [.env.example](automacao/.env.example)). O `.env` não vai para o Git.

> [!WARNING]
> **Cold start duplo:** front e API estão no plano gratuito do Render e podem levar de 30 a 60 s cada para acordar. O primeiro teste pode demorar; o `global-setup` aguarda os dois serviços por até 90 s cada.

> [!NOTE]
> Cada execução cria bases reais no banco de produção do GearRent (uma por worker e uma no teste de cadastro). Os CPFs são gerados por algoritmo, nunca de pessoas reais, e os e-mails usam `@example.com`.

## Contato

- GitHub: https://github.com/josevitor-dev0
- LinkedIn: https://www.linkedin.com/in/jos%C3%A9-vitor-soares-santos-188a7939a/
- E-mail: josevitorsoaressantos04@gmail.com
