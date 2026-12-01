import { component, html, design } from '../../../giant.js';

// prop → design key; values are that key's vocabulary
const PROPS = {
  size: 'text',
  weight: 'weight',
  align: 'textAlign',
  leading: 'leading',
  tracking: 'tracking',
  transform: 'case',
  decoration: 'decoration',
  wrap: 'wrap',
  color: 'tone'
};

export const Text = component.Text((props = {}, ...children) => {
  /**
   * Polymorphic typography. `as` picks the tag (default p); every other prop
   * in PROPS sets the matching design key, e.g. size: 'large', color: 'muted'.
   */
  const { as = 'p', size = 'medium', weight = 'regular', ...rest } = props;
  const d = {}, attrs = {};
  for (const [k, v] of Object.entries({ size, weight, ...rest })) k in PROPS ? d[PROPS[k]] = v : attrs[k] = v;
  return (html[as] || html.p)(design(d), attrs, ...children);
});
