'use client';

import { useActionState } from 'react';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { signIn } from './actions';

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, null);

  return (
    <form action={action} className="grid gap-5">
      <Field label="E-mail" name="email" type="email" autoComplete="username" required />
      <Field
        label="Senha"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      <p role="alert" className="text-danger min-h-6 text-sm">
        {state?.error}
      </p>
      <Button type="submit" disabled={pending}>
        {pending ? 'Entrando…' : 'Entrar'}
      </Button>
    </form>
  );
}
