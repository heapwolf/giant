import { component, html, design } from '../../../giant.js';

const { div, h3, p } = html;

const PAD = design({ pad: 'large' });

const VARIANTS = {
  default: design({ surface: 'raised', border: 'thin' }),
  outline: design({ border: 'thin' }),
  transparent: {},
  sunk: design({ surface: 'muted' })
};

/** @param {'default'|'outline'|'transparent'|'sunk'} [props.variant='default'] */
export const Card = component.Card(({ variant, ...props } = {}, ...children) =>
  div(VARIANTS[variant] || VARIANTS.default, design({ radius: 'medium' }), props, ...children));

export const CardHeader = component.CardHeader((props = {}, ...children) =>
  div(design({ layout: 'stack', gap: 'small' }), PAD, props, ...children));

export const CardTitle = component.CardTitle((props = {}, ...children) =>
  h3(design({ weight: 'semibold', leading: 'tight', margin: 'none' }), props, ...children));

export const CardDescription = component.CardDescription((props = {}, ...children) =>
  p(design({ text: 'small', tone: 'muted', margin: 'none' }), props, ...children));

// TODO(style): no single-side padding; `style-pad-start="none"` would replace the paddingBlockStart below.
export const CardContent = component.CardContent(({ style = {}, ...props } = {}, ...children) =>
  div({ ...PAD, ...props, style: { paddingBlockStart: 0, ...style } }, ...children));

export const CardFooter = component.CardFooter((props = {}, ...children) =>
  div(design({ layout: 'row', gap: 'small' }), PAD, props, ...children));
