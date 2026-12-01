import { component, html, design } from '../../../giant.js';

const { label, span } = html;

export const Label = component.Label(({ required = false, disabled = false, ...rest }, ...children) =>
  label(
    {
      ...design({
        layout: 'inline-block',
        text: 'small',
        weight: 'medium',
        leading: 'tight',
        interactive: disabled ? 'disabled' : 'clickable'
      }),
      ...rest,
      'data-disabled': String(disabled),
    },
    ...children,
    required && span(design({ tone: 'danger', padInline: 'xsmall', interactive: 'static' }), { 'aria-hidden': 'true' }, '*')
  )
);
