import { component, html, design } from '../../../giant.js';

export const Separator = component.Separator((props = {}) => {
  const { orientation = 'horizontal', decorative = true, ...rest } = props;
  const horizontal = orientation === 'horizontal';

  return html.div({
    ...design({ flex: 'none' }),
    ...(horizontal
      ? design({ divider: 'top', width: 'full' })
      : design({ divider: 'start', height: 'full' })),
    ...rest,
    role: decorative ? 'none' : 'separator',
    'aria-orientation': decorative ? undefined : orientation,
    'data-orientation': orientation
  });
});
