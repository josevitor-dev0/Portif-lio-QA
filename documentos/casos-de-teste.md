# Casos de Teste — GearRent

> **Nota:** o Gherkin deste documento é **documentação e não é executado**. A rastreabilidade com a automação é feita pelo ID `TC-xxx` no título de cada teste Playwright.
>
> Legenda de status: `[ ]` Pendente · `[x]` Passou · `[!]` Falhou. Regras marcadas com **[CONFIRMAR NO DEPLOY]** vêm do código e ainda não foram observadas no deploy. Contexto geral: [plano-de-testes.md](plano-de-testes.md).

---

## 1. Página inicial

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-001 | Página inicial | Exibir título e headline da landing | Positivo | Média | [x] |
| TC-002 | Página inicial | Links "Cadastre-se" e "Login" levam às páginas corretas | Positivo | Média | [x] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Página inicial

  Contexto:
    Dado que acesso a página inicial do GearRent

  Cenário: TC-001 - Exibir título e headline da landing
    Então o título da aba é "GearRent | Locação Inteligente de Equipamentos"
    E vejo a headline "Alugue o equipamento certo. Transforme a sua entrega."

  Cenário: TC-002 - Links "Cadastre-se" e "Login" levam às páginas corretas
    Quando clico em "Cadastre-se"
    Então sou levado a "cadastro.html"
    Quando volto e clico em "Login"
    Então sou levado a "login.html"
```

---

## 2. Cadastro

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-003 | Cadastro | Enviar formulário vazio | Negativo | Alta | [x] |
| TC-004 | Cadastro | Rejeitar CPF inválido | Negativo | Alta | [x] |
| TC-005 | Cadastro | Rejeitar e-mail com formato inválido | Negativo | Alta | [x] |
| TC-006 | Cadastro | Rejeitar senha com menos de 6 caracteres | Limite | Alta | [x] |
| TC-007 | Cadastro | Rejeitar confirmação de senha divergente | Negativo | Alta | [x] |
| TC-008 | Cadastro | Cadastrar base com dados válidos | Positivo | Alta | [x] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Cadastro de usuário administrador e base

  Contexto:
    Dado que acesso a página "cadastro.html"

  Cenário: TC-003 - Enviar formulário vazio
    Quando clico em "Cadastrar Minha Base" sem preencher nada
    Então vejo a mensagem "Preencha todos os campos para concluir o cadastro."

  Cenário: TC-004 - Rejeitar CPF inválido
    Quando preencho os campos válidos, exceto o CPF "111.111.111-11"
    E clico em "Cadastrar Minha Base"
    Então vejo a mensagem "Informe um CPF válido com 11 números."

  Cenário: TC-005 - Rejeitar e-mail com formato inválido
    Quando preencho os campos válidos, exceto o e-mail com formato inválido
    E clico em "Cadastrar Minha Base"
    Então vejo a mensagem "O e-mail informado não parece correto. Exemplo: nome@email.com"

  Cenário: TC-006 - Rejeitar senha com menos de 6 caracteres
    Quando informo senha e confirmação com 5 caracteres
    E clico em "Cadastrar Minha Base"
    Então vejo a mensagem "A senha deve ter pelo menos 6 caracteres."

  Cenário: TC-007 - Rejeitar confirmação de senha divergente
    Quando informo senha e confirmação diferentes
    E clico em "Cadastrar Minha Base"
    Então vejo a mensagem "A senha e a confirmação de senha precisam ser iguais."

  Cenário: TC-008 - Cadastrar base com dados válidos
    Quando preencho todos os campos com dados válidos (CPF válido gerado e e-mail único)
    E clico em "Cadastrar Minha Base"
    Então vejo a mensagem de sucesso "Cadastro realizado com sucesso! Sua base pessoal foi criada. Redirecionando para o login..."
    E sou redirecionado para "login.html"
```

---

## 3. Login

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-009 | Login | Enviar login com campos vazios | Negativo | Alta | [x] |
| TC-010 | Login | Rejeitar credenciais inválidas | Negativo | Alta | [x] |
| TC-011 | Login | Login válido redireciona para a Visão Geral | Positivo | Alta | [x] |
| TC-012 | Login | Link "Esqueci minha senha" leva à recuperação | Positivo | Baixa | [x] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Login

  Contexto:
    Dado que acesso a página "login.html"

  Cenário: TC-009 - Enviar login com campos vazios
    Quando clico em "Entrar" sem preencher os campos
    Então vejo a mensagem "Informe seu e-mail e sua senha para continuar."

  Cenário: TC-010 - Rejeitar credenciais inválidas
    Quando informo um e-mail e uma senha que não existem
    E clico em "Entrar"
    Então vejo a mensagem "E-mail ou senha incorretos."

  Cenário: TC-011 - Login válido redireciona para a Visão Geral
    Dado que existe uma base criada para o teste
    Quando informo e-mail e senha corretos
    E clico em "Entrar"
    Então sou redirecionado para "visao-geral.html"

  Cenário: TC-012 - Link "Esqueci minha senha" leva à recuperação
    Quando clico em "Esqueci minha senha"
    Então sou levado a "esqueci-senha.html"
```

---

## 4. Recuperação de senha

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-013 | Recuperação de senha | Exibir formulário de recuperação | Positivo | Média | [x] |
| TC-014 | Recuperação de senha | Enviar recuperação com e-mail vazio | Negativo | Média | [x] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Recuperação de senha

  Contexto:
    Dado que acesso a página "esqueci-senha.html"

  Cenário: TC-013 - Exibir formulário de recuperação
    Então vejo o título "Esqueci minha senha", o campo "E-mail" e o botão "Enviar Instruções"

  Cenário: TC-014 - Enviar recuperação com e-mail vazio
    Quando clico em "Enviar Instruções" sem informar o e-mail
    Então vejo a mensagem "Por favor, informe o seu e-mail."
```

---

## 5. Equipamentos

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-015 | Equipamentos | Cadastrar equipamento válido | Positivo | Alta | [x] |
| TC-016 | Equipamentos | Rejeitar diária igual a zero | Limite | Alta | [x] |
| TC-017 | Equipamentos | Rejeitar diária negativa | Negativo | Média | [x] |
| TC-018 | Equipamentos | Rejeitar nome vazio | Negativo | Alta | [x] |
| TC-019 | Equipamentos | Rejeitar categoria não selecionada | Negativo | Média | [x] |
| TC-020 | Equipamentos | Nome limitado a 150 caracteres | Limite | Baixa | [x] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Equipamentos

  Contexto:
    Dado que estou autenticado em uma base de teste
    E estou na página "equipamentos.html"

  Cenário: TC-015 - Cadastrar equipamento válido
    Quando clico em "Novo equipamento"
    E informo nome, categoria e valor da diária maior que zero
    E clico em "Salvar equipamento"
    Então o equipamento aparece na lista

  # Observado no deploy: o formulário não tem novalidate; a validação é nativa do navegador
  Cenário: TC-016 - Rejeitar diária igual a zero
    Quando informo valor da diária 0
    E clico em "Salvar equipamento"
    Então o formulário não é enviado
    E o campo de diária é marcado como inválido pelo navegador

  Cenário: TC-017 - Rejeitar diária negativa
    Quando informo valor da diária -10
    E clico em "Salvar equipamento"
    Então o formulário não é enviado
    E o campo de diária é marcado como inválido pelo navegador

  Cenário: TC-018 - Rejeitar nome vazio
    Quando deixo o nome em branco
    E clico em "Salvar equipamento"
    Então o formulário não é enviado
    E o campo de nome é marcado como inválido pelo navegador

  Cenário: TC-019 - Rejeitar categoria não selecionada
    Quando não seleciono a categoria
    E clico em "Salvar equipamento"
    Então o formulário não é enviado
    E o seletor de categoria é marcado como inválido pelo navegador

  Cenário: TC-020 - Nome limitado a 150 caracteres
    Quando digito um nome com 151 caracteres
    Então o campo trunca o valor em 150 caracteres (maxlength="150")
```

---

## 6. Clientes

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-021 | Clientes | Cadastrar cliente com CPF válido | Positivo | Alta | [x] |
| TC-022 | Clientes | Rejeitar documento inválido | Negativo | Alta | [x] |
| TC-023 | Clientes | Cadastrar cliente com CNPJ válido | Positivo | Média | [x] |
| TC-024 | Clientes | Rejeitar e-mail com formato inválido | Negativo | Média | [x] |
| TC-025 | Clientes | Reativar cliente excluído ao recadastrar o mesmo documento (API) | Positivo | Média | [x] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Clientes

  Contexto:
    Dado que estou autenticado em uma base de teste
    E estou na página "clientes.html"

  Cenário: TC-021 - Cadastrar cliente com CPF válido
    Quando clico em "Novo Cliente"
    E informo nome, endereço e um CPF válido
    E clico em "Salvar cliente"
    Então o cliente aparece na lista

  Cenário: TC-022 - Rejeitar documento inválido
    Quando informo um CPF com dígitos verificadores incorretos
    E clico em "Salvar cliente"
    Então vejo a mensagem "CPF inválido. Confira os dígitos."

  Cenário: TC-023 - Cadastrar cliente com CNPJ válido
    Quando seleciono "Pessoa Jurídica" e informo nome, endereço e um CNPJ válido
    E clico em "Salvar cliente"
    Então o cliente aparece na lista

  Cenário: TC-024 - Rejeitar e-mail com formato inválido
    Quando informo um e-mail sem formato válido
    E clico em "Salvar cliente"
    Então vejo a mensagem "Informe um endereço de e-mail válido."

  Cenário: TC-025 - Reativar cliente excluído ao recadastrar o mesmo documento (API)
    Dado que um cliente cadastrado com o documento X foi excluído via API
    Quando recadastro um cliente com o mesmo documento X
    Então a API retorna 201 mantendo o ID original e informando que o cadastro já existia e foi reativado
```

---

## 7. Locações

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-026 | Locações | Criar locação válida | Positivo | Alta | [x] |
| TC-027 | Locações | Rejeitar data prevista igual ou anterior à retirada | Negativo | Alta | [x] |
| TC-028 | Locações | Rejeitar locação sem equipamento | Negativo | Alta | [x] |
| TC-029 | Locações | Rejeitar locação sem cliente | Negativo | Média | [x] |
| TC-030 | Locações | Rejeitar locação para cliente inativo (API) | Negativo | Média | [x] |
| TC-031 | Locações | Rejeitar desconto maior que o valor das diárias (coberto por TC-060 na API; campo ausente na criação pela UI) | Limite | Média | [x] |
| TC-032 | Locações | Rejeitar devolução com data futura ou anterior à retirada (API) | Negativo | Média | [x] |
| TC-033 | Locações | Rejeitar cancelamento fora da regra (API) | Negativo | Média | [x] |
| TC-034 | Locações | Filtrar locações por status | Positivo | Média | [x] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Locações

  Contexto:
    Dado que estou autenticado em uma base com um cliente e um equipamento disponível
    E estou na página "locacoes.html"

  Cenário: TC-026 - Criar locação válida
    Quando abro a nova locação
    E escolho o cliente e o equipamento
    E informo retirada e data prevista posterior
    E envio a locação
    Então a locação aparece na tabela com status "Em andamento"

  Cenário: TC-027 - Rejeitar data prevista igual ou anterior à retirada
    Quando informo data prevista igual à retirada
    E envio a locação
    Então vejo a mensagem "A data prevista de devolução deve ser posterior à data de retirada."

  Cenário: TC-028 - Rejeitar locação sem equipamento
    Quando não seleciono nenhum equipamento
    E envio a locação
    Então vejo a mensagem "Selecione pelo menos um equipamento para criar a locação."

  Cenário: TC-029 - Rejeitar locação sem cliente
    Quando não seleciono cliente
    E envio a locação
    Então o formulário não é enviado e o diálogo permanece aberto

  Cenário: TC-030 - Rejeitar locação para cliente inativo (API)
    Dado que o cliente foi inativado
    Quando envio POST /api/locacoes para esse cliente
    Então a API retorna 422 com "Este cliente está inativo. Reative o cadastro antes de criar uma locação."

  # Observado no deploy: o modal de nova locação não possui campo de desconto (apenas a edição); a regra é validada na API em TC-060
  Cenário: TC-031 - Rejeitar desconto maior que o valor das diárias
    Quando envio POST /api/locacoes com valorDesconto maior que o total das diárias
    Então a API retorna 422 com "O desconto não pode ser maior que o valor das diárias."

  Cenário: TC-032 - Rejeitar devolução com data futura ou anterior à retirada (API)
    Dado que existe uma locação em andamento
    Quando envio PATCH /api/locacoes/{id}/devolucao com data futura
    Então a API retorna 400 com "A data de devolução não pode ser no futuro."
    Quando envio PATCH /api/locacoes/{id}/devolucao com data anterior à retirada
    Então a API retorna 422 com "A data de devolução não pode ser anterior à data de retirada."

  Cenário: TC-033 - Rejeitar cancelamento fora da regra (API)
    Dado que a data de retirada de uma locação já chegou
    Quando envio PATCH /api/locacoes/{id}/cancelamento
    Então a API retorna 422 com "Não é possível cancelar a locação depois que a data de retirada chegou."
    Dado que a locação foi concluída
    Quando envio PATCH /api/locacoes/{id}/cancelamento
    Então a API retorna 422 com "Só é possível cancelar uma locação que ainda está em andamento."

  Cenário: TC-034 - Filtrar locações por status
    Dado que existe ao menos uma locação "Em andamento"
    Quando seleciono o filtro de status "Em andamento" e aplico
    Então a tabela mostra apenas locações em andamento
    Quando seleciono o filtro de status "Cancelada" e aplico
    Então a locação em andamento não é exibida
```

---

## 8. Visão Geral

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-035 | Visão Geral | Exibir indicadores e lista de locações | Positivo | Média | [x] |
| TC-036 | Visão Geral | Filtrar por status de locação | Positivo | Baixa | [x] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Visão Geral

  Contexto:
    Dado que estou autenticado em uma base com uma locação criada
    E estou na página "visao-geral.html"

  Cenário: TC-035 - Exibir indicadores e lista de locações
    Então vejo os indicadores "Total de Locações" e "Locações Em Andamento"
    E a locação aparece na lista

  Cenário: TC-036 - Filtrar por status de locação
    Quando abro os filtros, seleciono um status e clico em "Aplicar"
    Então a lista mostra apenas locações desse status
```

---

## 9. Configurações

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-037 | Configurações | Alternar entre as abas de configuração | Positivo | Baixa | [x] |
| TC-038 | Configurações | Atualizar nome de exibição da base | Positivo | Baixa | [x] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Configurações

  Contexto:
    Dado que estou autenticado em uma base de teste
    E estou na página "configuracoes.html"

  Cenário: TC-037 - Alternar entre as abas de configuração
    Quando clico nas abas de operadores, base e perfil
    Então o conteúdo de cada aba é exibido

  Cenário: TC-038 - Atualizar nome de exibição da base
    Quando preencho os dados obrigatórios da base com um novo nome de exibição e salvo
    Então vejo a confirmação "Dados da base atualizados com sucesso."
    E o novo nome permanece salvo após recarregar a página
```

---

## 10. Validações de formulário

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-039 | Validações de formulário | Mensagem de erro da locação é substituída em novo envio inválido | Negativo | Média | [!] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Validações de formulário

  # Falha conhecida: BUG-02 (ver relatorio-de-bugs.md)
  Cenário: TC-039 - Mensagem de erro da locação é substituída em novo envio inválido
    Dado que estou na tela de nova locação
    Quando envio com data inválida
    E depois corrijo a data e envio sem equipamento
    Então a caixa de erro mostra apenas "Selecione pelo menos um equipamento para criar a locação."
```

---

## 11. Responsividade

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-040 | Responsividade | Landing sem rolagem horizontal no mobile | Positivo | Média | [x] |
| TC-041 | Responsividade | Cadastro sem rolagem horizontal no mobile | Positivo | Média | [x] |
| TC-042 | Responsividade | Login sem rolagem horizontal no mobile | Positivo | Média | [x] |
| TC-043 | Responsividade | Esqueci a senha sem rolagem horizontal no mobile | Positivo | Média | [!] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: Responsividade das páginas públicas

  Contexto:
    Dado que uso um viewport mobile de 375 px de largura

  Esquema do Cenário: Sem rolagem horizontal
    Quando acesso a página "<pagina>"
    Então a largura do conteúdo não excede a largura da janela

    Exemplos:
      | id     | pagina             |
      | TC-040 | index.html         |
      | TC-041 | cadastro.html      |
      | TC-042 | login.html         |
      | TC-043 | esqueci-senha.html |
```


---

## 12. API (Etapa 4)

Testes sem navegador, com o `request` do Playwright (`automacao/playwright/tests/api.spec.ts`). Contrato conferido em `/v3/api-docs`; status HTTP e mensagens observados no deploy em 2026-12-02. Não há coleção Postman neste repositório.

### Visão Executiva

| ID | Módulo | Título | Tipo | Prioridade | Status |
|---|---|---|---|---|---|
| TC-044 | API | API: health retorna UP | Positivo | Média | [x] |
| TC-045 | API | API: login válido retorna token | Positivo | Alta | [x] |
| TC-046 | API | API: login com credenciais inválidas retorna 401 | Negativo | Alta | [x] |
| TC-047 | API | API: login com campos vazios retorna 400 | Negativo | Média | [x] |
| TC-048 | API | API: cadastro com senha curta retorna 400 | Limite | Alta | [x] |
| TC-049 | API | API: cadastro com CPF inválido retorna 400 | Negativo | Alta | [x] |
| TC-050 | API | API: cadastro com e-mail já existente retorna 409 | Negativo | Média | [x] |
| TC-051 | API | API: equipamento sem token retorna 401 | Negativo | Alta | [x] |
| TC-052 | API | API: cadastrar equipamento válido retorna 201 | Positivo | Alta | [x] |
| TC-053 | API | API: equipamento com diária igual a zero retorna 400 | Limite | Alta | [x] |
| TC-054 | API | API: equipamento com diária negativa retorna 400 | Negativo | Média | [x] |
| TC-055 | API | API: equipamento sem nome retorna 400 | Negativo | Média | [x] |
| TC-056 | API | API: criar locação válida retorna 201 EM_ANDAMENTO | Positivo | Alta | [x] |
| TC-057 | API | API: data prevista igual à retirada retorna 422 | Negativo | Alta | [x] |
| TC-058 | API | API: locação sem equipamento retorna 400 | Negativo | Alta | [x] |
| TC-059 | API | API: desconto negativo retorna 400 | Negativo | Média | [x] |
| TC-060 | API | API: desconto maior que as diárias retorna 422 | Limite | Média | [x] |
| TC-061 | API | API: cliente inexistente retorna 404 | Negativo | Média | [x] |
| TC-062 | API | API: equipamento já alugado retorna 409 | Negativo | Média | [x] |

### Visão Técnica

```gherkin
# language: pt
Funcionalidade: API do GearRent

  Esquema do Cenário: Regras de negócio da API
    Dado que envio a requisição "<requisicao>" para a API
    Então a resposta tem status <status>

    Exemplos:
      | id     | requisicao                                  | status |
      | TC-044 | health retorna UP                           | 200    |
      | TC-045 | login válido retorna token                  | 200    |
      | TC-046 | login com credenciais inválidas retorna 401 | 401    |
      | TC-047 | login com campos vazios retorna 400         | 400    |
      | TC-048 | cadastro com senha curta retorna 400        | 400    |
      | TC-049 | cadastro com CPF inválido retorna 400       | 400    |
      | TC-050 | cadastro com e-mail já existente retorna 409 | 409    |
      | TC-051 | equipamento sem token retorna 401           | 401    |
      | TC-052 | cadastrar equipamento válido retorna 201    | 201    |
      | TC-053 | equipamento com diária igual a zero retorna 400 | 400    |
      | TC-054 | equipamento com diária negativa retorna 400 | 400    |
      | TC-055 | equipamento sem nome retorna 400            | 400    |
      | TC-056 | criar locação válida retorna 201 EM_ANDAMENTO | 201    |
      | TC-057 | data prevista igual à retirada retorna 422  | 422    |
      | TC-058 | locação sem equipamento retorna 400         | 400    |
      | TC-059 | desconto negativo retorna 400               | 400    |
      | TC-060 | desconto maior que as diárias retorna 422   | 422    |
      | TC-061 | cliente inexistente retorna 404             | 404    |
      | TC-062 | equipamento já alugado retorna 409          | 409    |
```
