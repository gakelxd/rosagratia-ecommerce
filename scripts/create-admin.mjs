// Cria um administrador do painel: npm run admin:criar -- pessoa@exemplo.com
// A senha é pedida no terminal, sem aparecer na tela nem no histórico.
import { createClient } from '@supabase/supabase-js';

process.loadEnvFile('.env.local');

const email = process.argv[2];
if (!email?.includes('@')) fail('Uso: npm run admin:criar -- pessoa@exemplo.com');
if (!process.stdin.isTTY) fail('Rode este comando em um terminal interativo.');

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
console.log(`Banco: ${new URL(url).host}`);
const password = await askHidden('Senha (mínimo de 12 caracteres): ');
if (password.length < 12) fail('A senha precisa ter ao menos 12 caracteres.');
if ((await askHidden('Repita a senha: ')) !== password) fail('As senhas não são iguais.');

const supabase = createClient(url, process.env.SUPABASE_SECRET_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const { data, error } = await supabase.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
});
if (error) fail(`Não foi possível criar o usuário: ${error.code ?? error.message}`);

const { error: adminError } = await supabase.from('admins').insert({ user_id: data.user.id });
if (adminError) {
  await supabase.auth.admin.deleteUser(data.user.id);
  fail(`Não foi possível dar acesso ao painel: ${adminError.code}`);
}
console.log('Administrador criado.');

function fail(message) {
  console.error(message);
  process.exit(1);
}

function askHidden(question) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process;
    let value = '';
    stdout.write(question);
    stdin.setRawMode(true);
    stdin.setEncoding('utf8');
    stdin.resume();
    const onData = (chunk) => {
      for (const char of chunk) {
        if (char === '\u0003') process.exit(130);
        if (char === '\r' || char === '\n') {
          stdin.off('data', onData);
          stdin.setRawMode(false);
          stdin.pause();
          stdout.write('\n');
          return resolve(value);
        }
        if (char === '\u007f' || char === '\b') value = value.slice(0, -1);
        else value += char;
      }
    };
    stdin.on('data', onData);
  });
}
