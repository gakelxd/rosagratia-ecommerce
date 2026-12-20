import type { ComponentProps } from 'react';

const variants = {
  primary: 'bg-wine-600 text-white hover:bg-wine-700',
  outline: 'border border-wine-600 text-wine-600 hover:bg-rose-100',
} as const;

type Props = ComponentProps<'button'> & { variant?: keyof typeof variants };

export function Button({ variant = 'primary', className = '', ...props }: Props) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
