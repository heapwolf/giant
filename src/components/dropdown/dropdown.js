import { component, html, signal, design } from '../../../giant.js';

const { div, button, span, input, svg, path } = html;

const icon = (d, attributes) => svg({
  viewBox: '0 0 24 24', width: '16', height: '16', fill: 'none', stroke: 'currentColor',
  'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...attributes
}, path({ d }));

const getNodeText = (node) => {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node !== 'object') return String(node);
  if (node.nodeType) return node.textContent || '';
  if (node._type === '#text') return node.attributes?.text || '';
  return Array.from(node.children || []).map(getNodeText).join('');
};

// TODO(style): no start-only padding; items and labels leave room for the selection indicator
const INDENT = { paddingInlineStart: 'var(--space-xlarge)' };

const TRIGGER = design({
  layout: 'row',
  justify: 'between',
  gap: 'small',
  width: 'full',
  padInline: 'medium',
  radius: 'small',
  leading: 'tight'
});

const SIZES = { sm: 'xsmall', md: 'small', lg: 'medium' };

const VARIANTS = {
  default: design({ emphasis: 'field', border: 'thin', surface: 'raised' }),
  ghost: design({ emphasis: 'ghost' })
};

const CONTENT = {
  ...design({
    position: 'absolute',
    layer: 'overlay',
    layout: 'stack',
    width: 'full',
    maxHeight: 'medium',
    overflow: 'auto',
    pad: 'xsmall',
    surface: 'overlay',
    border: 'thin',
    radius: 'medium',
    motion: 'slide-in'
  }),
  // TODO(style): no anchor placement (below the trigger)
  style: { top: 'calc(100% + var(--space-xsmall))' }
};

const ITEM = {
  ...design({
    position: 'relative',
    layout: 'row',
    padBlock: 'xsmall',
    padInline: 'small',
    radius: 'small',
    text: 'small',
    tone: 'neutral',
    emphasis: 'ghost'
  }),
  style: INDENT
};

const INDICATOR = {
  'data-select-indicator': 'true',
  ...design({
    position: 'absolute',
    visibility: 'invisible',
    motion: 'all'
  }),
  // TODO(style): no inline-start inset
  style: { insetInlineStart: 'var(--space-small)' }
};

const LABEL = {
  ...design({
    padBlock: 'xsmall',
    padInline: 'medium',
    text: 'small',
    weight: 'semibold',
    tone: 'muted'
  }),
  style: INDENT
};

export const Dropdown = component.Dropdown(function (props, ...children) {
  const {
    value,
    defaultValue,
    multiple = false,
    onValueChange,
    disabled = false,
    invalid = false,
    variant = 'default',
    size = 'md',
    name,
    id,
    placeholder = 'Select...',
    ...rest
  } = props;

  const toValue = (v) => (multiple ? (Array.isArray(v) ? v : v ? [v] : []) : v || '');

  const rootId = signal.id(id || `dropdown-${Math.random().toString(36).slice(2, 9)}`).value;
  const isOpen = signal.isOpen(false);
  const selected = signal.selectedValue(toValue(value !== undefined ? value : defaultValue));
  const prevValue = signal._prevValueProp(value);

  if (value !== undefined && value !== prevValue.value) {
    selected.value = toValue(value);
    prevValue.value = value;
  }

  const isSelected = (val) => (multiple ? selected.value.includes(String(val)) : String(val) === String(selected.value));

  const open = () => { if (!disabled) isOpen.value = true; };
  const close = () => { isOpen.value = false; };
  const toggle = () => { if (!disabled) isOpen.value = !isOpen.value; };
  const getValue = () => selected.value;
  const setValue = (next) => { selected.value = toValue(next); };

  // Close on any click outside. The render signal removes the listener on the next render (or close).
  if (isOpen.value && this.signal) {
    const { signal: abort } = this;
    setTimeout(() => document.addEventListener('click', (e) => {
      if (!e.composedPath().includes(this)) close();
    }, { signal: abort }));
  }

  const handleRootClick = (e) => {
    const option = e.target.closest('[role="option"]');
    if (!option || option.getAttribute('aria-disabled') === 'true') return;

    const itemValue = option.getAttribute('data-value');
    if (multiple) {
      const rest = selected.value.filter((v) => v !== itemValue);
      selected.value = rest.length < selected.value.length ? rest : [...selected.value, itemValue];
    } else {
      selected.value = itemValue;
      isOpen.value = false;
    }
    onValueChange?.(selected.value, e);
  };

  const items = children.filter(Boolean);

  const selectedTexts = [];
  const collect = (nodes) => {
    for (const node of Array.from(nodes || [])) {
      if (!node || typeof node !== 'object') continue;
      const val = node.nodeType === 1 ? node.getAttribute('data-value') : node.attributes?.['data-value'] ?? node.attributes?.value;
      if (val == null) collect(node.children);
      else if (isSelected(val)) selectedTexts.push(getNodeText(node).trim());
    }
  };
  collect(items);

  const label = selectedTexts.join(', ') ||
    (multiple ? (selected.value.length ? `${selected.value.length} selected` : '') : selected.value);

  if (isOpen.value) {
    queueMicrotask(() => {
      const content = document.getElementById(`${rootId}-content`);
      if (!content) return;

      const options = [...content.querySelectorAll('[role="option"]')];
      for (const opt of options) {
        const on = isSelected(opt.getAttribute('data-value'));
        opt.setAttribute('aria-selected', String(on));
        const indicator = opt.querySelector('[data-select-indicator]');
        if (on) indicator?.removeAttribute('style-visibility');
        else indicator?.setAttribute('style-visibility', 'invisible');
      }

      // scroll the selected item to the middle of the list
      const target = options.find((opt) => opt.getAttribute('aria-selected') === 'true') || options[0];
      if (target) content.scrollTop = target.offsetTop - (content.offsetHeight - target.offsetHeight) / 2;
    });
  }

  return [
    open, close, toggle, getValue, setValue,

    div(
      design({ position: 'relative', layout: 'inline-block', width: 'full', interactive: 'static' }),
      rest,
      { id: rootId, onclick: handleRootClick },
      button(
        TRIGGER,
        VARIANTS[variant] || VARIANTS.default,
        {
          ...design({
            padBlock: SIZES[size] || SIZES.md,
            tone: invalid && variant !== 'ghost' ? 'danger' : undefined,
            // disabled cursor/opacity come from style-emphasis + :disabled
            interactive: disabled ? undefined : 'clickable'
          }),
          'aria-invalid': invalid ? 'true' : undefined,
          id: `${rootId}-trigger`,
          type: 'button',
          role: 'combobox',
          'aria-expanded': String(isOpen.value),
          'aria-haspopup': 'listbox',
          disabled,
          onclick: toggle
        },
        span(design({ tone: label ? undefined : 'muted', textAlign: 'start', wrap: 'truncate' }), label || placeholder),
        icon('m6 9 6 6 6-6', { 'aria-hidden': 'true', ...design({ tone: 'muted', motion: 'all' }), style: { rotate: isOpen.value ? '180deg' : '0deg' } })
      ),
      isOpen.value
        ? div(CONTENT, {
            id: `${rootId}-content`,
            role: 'listbox',
            'aria-labelledby': `${rootId}-trigger`,
            'aria-multiselectable': multiple ? 'true' : undefined
          }, ...items)
        : null,
      ...(name ? [].concat(selected.value).map((v) => input({ type: 'hidden', name, value: v })) : [])
    )
  ];
});

Dropdown.Item = (...args) => {
  const { attributes: { value, disabled, ...rest }, children } = div(...args);
  return div(
    ITEM,
    rest,
    { role: 'option', 'data-value': value, 'aria-disabled': disabled ? 'true' : undefined },
    span(INDICATOR, icon('M20 6 9 17l-5-5')),
    ...children
  );
};

Dropdown.ItemText = (...args) => span(...args);
Dropdown.ItemIndicator = (...args) => span(INDICATOR, ...args);
Dropdown.Label = (...args) => div(LABEL, ...args);
Dropdown.Group = (...args) => div(...args, { role: 'group' });
Dropdown.Separator = (...args) => div(design({ padBlock: 'xsmall' }), ...args, { role: 'separator' }, div(design({ divider: 'top' })));
