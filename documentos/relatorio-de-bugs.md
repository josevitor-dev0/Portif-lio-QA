# Relatório de Bugs — GearRent

## Template

Copie o bloco abaixo para cada bug novo.

```markdown
### BUG-01 — [Título objetivo]

| Campo | Valor |
|---|---|
| ID | BUG-01 |
| Severidade | [Crítica / Alta / Média / Baixa] |
| Prioridade | [Alta / Média / Baixa] |
| Ambiente | [SO] / [Navegador e versão] / [URL] |
| Feature | [Módulo/tela] |
| Caso relacionado | TC-xxx |
| Data da execução | AAAA-MM-DD |

**Pré-condições:** [...]

**Passos para reproduzir:**
1. [...]
2. [...]

**Resultado obtido:** [...]

**Resultado esperado:** [...]

**Impacto:** [...]

**Evidência:** `../evidencias/screenshots/BUG-01_descricao.png`
```

> No bug real, troque a evidência pela imagem embutida: `![BUG-01](../evidencias/screenshots/BUG-01_descricao.png)`, depois que o arquivo existir em `evidencias/screenshots/`.

## Bugs encontrados

Esta seção só recebe bugs reproduzidos de fato contra o deploy, com a data da execução.

### BUG-01 — Página "Esqueci minha senha" tem rolagem horizontal no mobile

| Campo | Valor |
|---|---|
| ID | BUG-01 |
| Severidade | Baixa |
| Prioridade | Baixa |
| Ambiente | Windows / Chromium 159 com emulação Pixel 5 (Playwright) / https://gearrent-1.onrender.com/esqueci-senha.html |
| Feature | Recuperação de senha (layout responsivo) |
| Caso relacionado | TC-043 |
| Data da execução | 2026-12-02 |

**Pré-condições:** nenhuma (página pública).

**Passos para reproduzir:**
1. Abrir `https://gearrent-1.onrender.com/esqueci-senha.html` com viewport mobile (Pixel 5, 393 px de largura).
2. Aguardar o carregamento completo.
3. Comparar `document.documentElement.scrollWidth` com `clientWidth`.

**Resultado obtido:** `scrollWidth` = 413 px e `clientWidth` = 393 px (20 px de excesso). A página rola na horizontal.

**Resultado esperado:** conteúdo sem rolagem horizontal, como nas páginas inicial, de cadastro e de login.

**Impacto:** layout quebrado no mobile na tela de recuperação de senha; não impede o uso.

**Observação:** na Etapa 0, a inspeção manual (viewport ~375 px) indicou o botão "Cadastrar-se" do topo como possível causa. Isso não foi confirmado por mim na reprodução automatizada. [PREENCHER: confirmar elemento causador]

**Evidência:** ![BUG-01](../evidencias/screenshots/BUG-01_overflow-esqueci-senha.png)

<!-- Candidatos observados na Etapa 0 (reconhecimento) ainda NÃO reproduzidos por mim e, portanto, não registrados:
     overflow horizontal em esqueci-senha.html (375 px); #newRentalError acumulando mensagens;
     contador "0 no total" em locacoes/visao-geral. Serão registrados somente após reprodução. -->
