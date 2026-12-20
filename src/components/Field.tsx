import type { ComponentProps } from 'react';

type Props = Omit<ComponentProps<'input'>, 'id'> & { label: string; name: string };

export function Field({ label, name, ...props }: Props) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        className="border-line-strong min-h-11 rounded-xl border bg-white px-4 text-base"
        {...props}
      />
    </div>
  );
}
