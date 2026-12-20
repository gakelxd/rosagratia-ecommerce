// Cria .env.local com as chaves do Supabase local. Nunca sobrescreve um arquivo existente.
import { execSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';

const FILE = '.env.local';
if (existsSync(FILE)) {
  console.error(`${FILE} já existe. Apague ou renomeie se quiser gerar outro.`);
  process.exit(1);
}

const status = JSON.parse(
  execSync('npx supabase status -o json', {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }),
);
const env = {
  NEXT_PUBLIC_SITE_URL: 'http://localhost:3000',
  NEXT_PUBLIC_SUPABASE_URL: status.API_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: status.PUBLISHABLE_KEY,
  SUPABASE_SECRET_KEY: status.SECRET_KEY,
};
const missing = Object.keys(env).filter((name) => !env[name]);
if (missing.length > 0) {
  console.error(`O Supabase local não informou: ${missing.join(', ')}. Rode npm run db:start.`);
  process.exit(1);
}
writeFileSync(
  FILE,
  Object.entries(env)
    .map(([name, value]) => `${name}=${value}\n`)
    .join(''),
);
console.log(`${FILE} criado.`);
