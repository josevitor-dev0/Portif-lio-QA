# Evidências

Esta pasta guarda as evidências **curadas manualmente** (bugs reportados e casos de teste relevantes).

> As saídas automáticas do Playwright (`test-results`, `playwright-report`) ficam dentro de `automacao/` e **não** são gravadas aqui, porque o Playwright limpa o `outputDir` a cada execução.

## Padrão de nomes

| Tipo | Padrão | Exemplo |
|---|---|---|
| Captura de bug | `BUG-01_descricao-curta.png` | `BUG-01_overflow-esqueci-senha.png` |
| Captura de caso de teste | `TC-005_descricao-curta.png` | `TC-005_senha-divergente.png` |
| Vídeo de bug | `BUG-01_descricao-curta.webm` | `BUG-01_overflow-esqueci-senha.webm` |

## Pastas

- `screenshots/`: imagens `.png`
- `videos/`: gravações `.webm`

Use minúsculas, sem acentos, com hífens na descrição.
