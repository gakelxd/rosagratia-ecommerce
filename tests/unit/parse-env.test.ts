import { expect, test } from 'vitest';
import { z } from 'zod';
import { parseEnv } from '@/shared/parse-env';

const schema = z.object({ SITE: z.url(), SECRET: z.string().min(10) });

test('devolve as variáveis válidas', () => {
  const env = { SITE: 'https://example.com', SECRET: 'abcdefghij' };
  expect(parseEnv(schema, env)).toEqual(env);
});

test('cita os nomes com problema e nunca os valores', () => {
  const read = () => parseEnv(schema, { SITE: 'endereco-ruim', SECRET: 'curta' });
  expect(read).toThrow('Variáveis de ambiente ausentes ou inválidas: SITE, SECRET');
  expect(read).not.toThrow(/endereco-ruim|curta/);
});
