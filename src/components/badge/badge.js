import { component, html, signal, design } from '../../../giant.js';

const BASE = design({
  layout: 'inline',
  gap: 'xsmall',
  border: 'thin',
  radius: 'small',
  text: 'xsmall',
  weight: 'medium',
  case: 'upper',
  font: 'mono',
  padBlock: 'none',
  padInline: 'small',
  interactive: 'static',
  motion: 'all',
});

const VARIANTS = {
  default: design({ tone: 'accent', emphasis: 'soft' }),
  secondary: design({ tone: 'neutral', emphasis: 'soft' }),
  destructive: design({ tone: 'danger', emphasis: 'soft' }),
  outline: design({ tone: 'neutral', emphasis: 'outline' }),
};

export const Badge = component.Badge((props = {}, ...children) => {
  const { variant, ...rest } = props;
  const current = signal.variant(variant || 'default');

  // a changed `variant` prop wins over setVariant()
  if (variant !== undefined && variant !== current._lastProp) current.value = variant;
  current._lastProp = variant;

  return [
    { setVariant: (v) => { current.value = v; } },
    html.div({ ...BASE, ...(VARIANTS[current.value] || VARIANTS.default), ...rest }, ...children)
  ];
});
