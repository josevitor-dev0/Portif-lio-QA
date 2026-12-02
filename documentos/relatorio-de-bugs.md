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

> No bug real, troque o caminho pela imagem embutida (sintaxe Markdown de imagem apontando para `../evidencias/screenshots/<arquivo>.png`), depois que o arquivo existir em `evidencias/screenshots/`.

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

**Elemento causador:** `.topbar__actions` / `button.btn-secondary` ("Cadastrar-se"), cuja borda direita atinge 413 px em viewport de 393 px (confirmado via `getBoundingClientRect()`).

**Evidência:** ![BUG-01](../evidencias/screenshots/BUG-01_overflow-esqueci-senha.png)

---

### BUG-02 — Caixa de erro da nova locação (`#newRentalError`) acumula mensagens anteriores

| Campo | Valor |
|---|---|
| ID | BUG-02 |
| Severidade | Baixa |
| Prioridade | Média |
| Ambiente | Windows / Chromium 159 (Playwright Desktop Chrome) / https://gearrent-1.onrender.com/locacoes.html |
| Feature | Locações — Modal de Nova Locação |
| Caso relacionado | TC-039 |
| Data da execução | 2026-12-02 |

**Pré-condições:** autenticado em uma base com ao menos um cliente ativo e um equipamento disponível.

**Passos para reproduzir:**
1. Acessar `locacoes.html` e abrir "Nova locação".
2. Selecionar cliente e equipamento, preencher data prevista igual à retirada e submeter (exibe o erro de data).
3. Corrigir as datas para um período válido, desmarcar o equipamento e submeter novamente.

**Resultado obtido:** `#newRentalError` exibe as duas mensagens concatenadas: `"A data prevista de devolução deve ser posterior à data de retirada. Selecione pelo menos um equipamento para criar a locação."`

**Resultado esperado:** exibir apenas a mensagem referente ao erro da submissão atual (`"Selecione pelo menos um equipamento para criar a locação."`), limpando o alerta anterior antes de revalidar.

**Impacto:** confunde o operador, fazendo parecer que o erro já corrigido (datas) continua inválido.

**Evidência:** ![BUG-02](../evidencias/screenshots/BUG-02_acumulo-erro-locacao.png)

<!-- Candidato observado e ainda sob avaliação de regra de negócio:
     contador de paginação exibe "1 nesta página · 0 no total" em locacoes.html / visao-geral.html. -->
