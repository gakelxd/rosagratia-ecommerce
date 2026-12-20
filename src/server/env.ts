import 'server-only';
import { z } from 'zod';
import { parseEnv } from '@/shared/parse-env';

const schema = z.object({ SUPABASE_SECRET_KEY: z.string().min(1) });

export function serverEnv() {
  return parseEnv(schema, process.env);
}
