import type { z } from 'zod';

// Falha citando só os nomes das variáveis: valores podem ser segredos e iriam para o log.
export function parseEnv<T extends z.ZodType>(schema: T, source: unknown): z.output<T> {
  const result = schema.safeParse(source);
  if (result.success) return result.data;
  const names = [...new Set(result.error.issues.map((issue) => issue.path.join('.')))];
  throw new Error(`Variáveis de ambiente ausentes ou inválidas: ${names.join(', ')}`);
}
