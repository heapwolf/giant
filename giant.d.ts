/**
 * GIANT.JS
 * Build Date: 2026-11-30T07:53:47.920Z
 * Integrity: sha256-e1563c74dda2d3d79d86284e9fd58ae1571e6735f914b73157cb5d9098ef5a98
 */

/** Design decisions, generated from giant.css. Each one renders as a style-* attribute. */
export interface Design {
  visibility?: 'invisible' | 'hidden' | 'screen-reader' | null | false;
  layout?: 'block' | 'inline-block' | 'stack' | 'row' | 'cluster' | 'inline' | 'center' | 'grid' | null | false;
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline' | null | false;
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | null | false;
  position?: 'relative' | 'absolute' | 'fixed' | 'sticky' | null | false;
  inset?: 'fill' | 'top' | 'bottom' | null | false;
  layer?: 'base' | 'raised' | 'overlay' | 'modal' | 'top' | null | false;
  overflow?: 'visible' | 'hidden' | 'auto' | 'clip' | null | false;
  gap?: 'none' | 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | null | false;
  pad?: 'none' | 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | null | false;
  padBlock?: 'none' | 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | null | false;
  padInline?: 'none' | 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | null | false;
  width?: 'full' | 'fit' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | null | false;
  maxWidth?: 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | 'prose' | null | false;
  maxHeight?: 'small' | 'medium' | 'large' | 'screen' | null | false;
  size?: 'xsmall' | 'small' | 'medium' | 'large' | null | false;
  flex?: 'grow' | 'none' | null | false;
  height?: 'full' | 'screen' | null | false;
  margin?: 'none' | 'auto' | 'inline-auto' | null | false;
  ratio?: 'square' | 'video' | null | false;
  radius?: 'none' | 'small' | 'medium' | 'large' | 'round' | null | false;
  border?: 'none' | 'thin' | 'thick' | 'dashed' | null | false;
  surface?: 'base' | 'muted' | 'raised' | 'overlay' | 'scrim' | null | false;
  tone?: 'neutral' | 'muted' | 'accent' | 'success' | 'warning' | 'danger' | null | false;
  emphasis?: 'solid' | 'soft' | 'outline' | 'ghost' | 'link' | 'field' | 'knob' | null | false;
  divider?: 'top' | 'bottom' | 'start' | 'end' | null | false;
  interactive?: 'clickable' | 'drag' | 'static' | 'inert' | 'disabled' | 'precise' | null | false;
  text?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | null | false;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold' | null | false;
  font?: 'sans' | 'serif' | 'mono' | null | false;
  leading?: 'tight' | 'normal' | 'loose' | null | false;
  tracking?: 'tight' | 'normal' | 'wide' | null | false;
  case?: 'upper' | 'lower' | 'title' | null | false;
  textAlign?: 'start' | 'center' | 'end' | null | false;
  wrap?: 'nowrap' | 'truncate' | 'balance' | 'pretty' | 'pre' | 'pre-wrap' | 'anywhere' | null | false;
  decoration?: 'none' | 'underline' | 'strike' | 'hover' | null | false;
  fit?: 'cover' | 'contain' | null | false;
  motion?: 'colors' | 'all' | 'fade-in' | 'spin' | 'slide-in' | 'fade-out' | 'slide-out' | null | false;
}

/** Allowed values for each design key. */
export declare const styles: {
  readonly visibility: readonly ['invisible', 'hidden', 'screen-reader'];
  readonly layout: readonly ['block', 'inline-block', 'stack', 'row', 'cluster', 'inline', 'center', 'grid'];
  readonly align: readonly ['start', 'center', 'end', 'stretch', 'baseline'];
  readonly justify: readonly ['start', 'center', 'end', 'between', 'around'];
  readonly position: readonly ['relative', 'absolute', 'fixed', 'sticky'];
  readonly inset: readonly ['fill', 'top', 'bottom'];
  readonly layer: readonly ['base', 'raised', 'overlay', 'modal', 'top'];
  readonly overflow: readonly ['visible', 'hidden', 'auto', 'clip'];
  readonly gap: readonly ['none', 'xsmall', 'small', 'medium', 'large', 'xlarge', 'xxlarge'];
  readonly pad: readonly ['none', 'xsmall', 'small', 'medium', 'large', 'xlarge', 'xxlarge'];
  readonly padBlock: readonly ['none', 'xsmall', 'small', 'medium', 'large', 'xlarge', 'xxlarge'];
  readonly padInline: readonly ['none', 'xsmall', 'small', 'medium', 'large', 'xlarge', 'xxlarge'];
  readonly width: readonly ['full', 'fit', 'small', 'medium', 'large', 'xlarge', 'xxlarge'];
  readonly maxWidth: readonly ['small', 'medium', 'large', 'xlarge', 'xxlarge', 'prose'];
  readonly maxHeight: readonly ['small', 'medium', 'large', 'screen'];
  readonly size: readonly ['xsmall', 'small', 'medium', 'large'];
  readonly flex: readonly ['grow', 'none'];
  readonly height: readonly ['full', 'screen'];
  readonly margin: readonly ['none', 'auto', 'inline-auto'];
  readonly ratio: readonly ['square', 'video'];
  readonly radius: readonly ['none', 'small', 'medium', 'large', 'round'];
  readonly border: readonly ['none', 'thin', 'thick', 'dashed'];
  readonly surface: readonly ['base', 'muted', 'raised', 'overlay', 'scrim'];
  readonly tone: readonly ['neutral', 'muted', 'accent', 'success', 'warning', 'danger'];
  readonly emphasis: readonly ['solid', 'soft', 'outline', 'ghost', 'link', 'field', 'knob'];
  readonly divider: readonly ['top', 'bottom', 'start', 'end'];
  readonly interactive: readonly ['clickable', 'drag', 'static', 'inert', 'disabled', 'precise'];
  readonly text: readonly ['xsmall', 'small', 'medium', 'large', 'xlarge', 'xxlarge'];
  readonly weight: readonly ['regular', 'medium', 'semibold', 'bold'];
  readonly font: readonly ['sans', 'serif', 'mono'];
  readonly leading: readonly ['tight', 'normal', 'loose'];
  readonly tracking: readonly ['tight', 'normal', 'wide'];
  readonly case: readonly ['upper', 'lower', 'title'];
  readonly textAlign: readonly ['start', 'center', 'end'];
  readonly wrap: readonly ['nowrap', 'truncate', 'balance', 'pretty', 'pre', 'pre-wrap', 'anywhere'];
  readonly decoration: readonly ['none', 'underline', 'strike', 'hover'];
  readonly fit: readonly ['cover', 'contain'];
  readonly motion: readonly ['colors', 'all', 'fade-in', 'spin', 'slide-in', 'fade-out', 'slide-out'];
};

/** Applies a composable design system to an element or component. */
export declare function design(d: Design): Attributes;

export interface VNode { readonly _type: string; toString(): string; }
export type Child = string | number | boolean | null | undefined | VNode | Node | ((...args: any[]) => any) | Child[];
export type Attributes = { class?: string | Array<string | false | null | undefined>; [attribute: string]: unknown };
export interface ElementFactory {
  (attributes: Attributes, ...children: Child[]): VNode;
  (...children: Child[]): VNode;
}

export declare function createRoot(Fn: any): any;
export declare function createElement(type: any, ...args: any[]): VNode;
export declare function component(Fn: any, tagName?: string): any;
export declare const html: Record<string, ElementFactory>;
export declare function match(p: Element | null, s?: string): Element | null;
