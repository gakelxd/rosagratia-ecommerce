import { z } from 'zod';
import { parseEnv } from './parse-env';

const schema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1),
});

// O Next troca cada `process.env.NEXT_PUBLIC_*` pelo valor durante o build, e só
// reconhece o nome escrito por extenso. Lido sob demanda para o build não exigir banco.
export function publicEnv() {
  return parseEnv(schema, {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  });
}
