/** Gera um CPF válido (algoritmo oficial dos dígitos verificadores). Nunca usa CPF de pessoa real. */
export function generateCpf(): string {
  let digits: number[];
  do {
    digits = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10));
  } while (digits.every((d) => d === digits[0]));

  const checkDigit = (base: number[]): number => {
    const weight = base.length + 1;
    const sum = base.reduce((acc, d, i) => acc + d * (weight - i), 0);
    const rest = (sum * 10) % 11;
    return rest === 10 ? 0 : rest;
  };

  const d1 = checkDigit(digits);
  const d2 = checkDigit([...digits, d1]);
  return [...digits, d1, d2].join('');
}

/** E-mail único por execução, em domínio reservado para testes. */
export function uniqueEmail(prefix = 'qa'): string {
  const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return `${prefix}+${suffix}@example.com`;
}

/** Data (AAAA-MM-DD) deslocada em N dias a partir de hoje, no fuso local. */
export function isoDate(offsetDays = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Texto aleatório curto para nomes de teste. */
export function uniqueName(prefix: string): string {
  return `${prefix} ${Math.floor(Math.random() * 100000)}`;
}
