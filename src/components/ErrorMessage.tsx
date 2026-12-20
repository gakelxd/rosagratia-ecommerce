import type { ReactNode } from 'react';

type Props = { title: string; children: ReactNode; action: ReactNode };

export function ErrorMessage({ title, children, action }: Props) {
  return (
    <section className="mx-auto grid max-w-xl justify-items-start gap-5 px-5 py-20">
      <h1 className="text-4xl">{title}</h1>
      <p>{children}</p>
      {action}
    </section>
  );
}
