import { component, html, design } from '../../../giant.js';

const BASE = design({
  layout: 'inline',
  gap: 'small',
  radius: 'small',
  border: 'thin',
  weight: 'medium',
  tone: 'neutral',
});

const VARIANTS = {
  primary: design({ emphasis: 'solid' }),
  secondary: design({ emphasis: 'soft' }),
  outline: design({ emphasis: 'outline' }),
  ghost: design({ emphasis: 'ghost' }),
  link: design({ emphasis: 'link', padBlock: 'none', padInline: 'none' }),
  destructive: design({ emphasis: 'solid', tone: 'danger' }),
  attention: design({ emphasis: 'solid', tone: 'success' }),
};

const SIZES = {
  sm: design({ text: 'xsmall', padBlock: 'xsmall', padInline: 'xsmall', case: 'upper', tracking: 'wide' }),
  md: design({ text: 'small', padBlock: 'small', padInline: 'small' }),
  lg: design({ text: 'medium', padBlock: 'small', padInline: 'medium' }),
  icon: design({ pad: 'small', ratio: 'square' }),
};

// A disabled native button never fires click, so `loading` only has to disable it.
export const Button = component.Button(({ variant = 'primary', size = 'md', loading, disabled, type = 'button', ...rest } = {}, ...children) =>
  html.button({
    ...BASE,
    ...SIZES[size],
    ...VARIANTS[variant],
    ...rest,
    type,
    disabled: Boolean(disabled || loading),
    'aria-busy': loading ? 'true' : undefined,
  }, ...children)
);
