import { component, signal, html, design } from '../../../giant.js';
import { Button } from '../button/button.js';

const { div, button, pre, span, svg, rect, path, polyline } = html;

// token patterns, each with the design tone it is highlighted in
const PATTERNS = [
  [/\/\*[\s\S]*?\*\//g, 'muted'], // block comment
  [/(?:^|[^:\w])(\s*\/\/.*$)/gm, 'muted'], // line comment
  [/`[\s\S]*?`/g, 'success'],
  [/'[^'\n]*'/g, 'success'],
  [/"[^"\n]*"/g, 'success'],
  [/<\/?(?=[a-zA-Z])/g, 'muted'], // tag bracket
  [/(?<=<\/?)[a-zA-Z0-9-]+/g, 'warning'], // tag name
  [/\b[a-zA-Z-]+(?=\s*=)/g, 'warning'], // attribute name
  [/\b(abstract|async|await|boolean|break|case|catch|class|const|continue|debugger|default|delete|do|else|export|extends|false|finally|for|function|if|import|in|instanceof|let|new|null|return|super|switch|this|throw|true|try|typeof|var|void|while|with|yield)\b/g, 'accent'],
  [/\b\d+(\.\d+)?\b/g, 'warning'],
  [/[{}[\]().,:;<>+=\-*/%&|^!~?]/g, 'muted']
];

// → lines of { value, tone } tokens (tone undefined for plain text)
function highlight(code) {
  const lines = [[]];
  const push = (value, tone) => value.split('\n').forEach((part, i) => {
    if (i > 0) lines.push([]);
    if (part) lines[lines.length - 1].push({ value: part, tone });
  });

  let at = 0;
  while (at < code.length) {
    let best = null;
    for (const [regex, tone] of PATTERNS) {
      regex.lastIndex = at;
      const m = regex.exec(code);
      if (m && (!best || m.index < best.index)) best = { index: m.index, value: m[0], tone };
    }
    if (!best) {
      push(code.slice(at));
      break;
    }
    push(code.slice(at, best.index));
    push(best.value, best.tone);
    at = best.index + best.value.length;
  }
  return lines;
}

const ICON = { viewBox: '0 0 24 24', width: '14', height: '14', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
const COPY_ICON = () => svg(ICON, rect({ x: '9', y: '9', width: '13', height: '13', rx: '2', ry: '2' }), path({ d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' }));
const CHECK_ICON = () => svg(ICON, design({ tone: 'success' }), polyline({ points: '20 6 9 17 4 12' }));

const ROW = design({ layout: 'row' });
const SHOUT = design({ case: 'upper', weight: 'bold' });

export const CodeView = component.CodeView((props = {}) => {
  // `tabs`, or one tab from `exampleCode`/`code` (+ `tab1Label`) and one from `componentCode` (+ `filename`)
  const code = props.exampleCode || props.code;
  let tabs = props.tabs?.length ? props.tabs : [
    code && { label: props.tab1Label || 'Example Code', code },
    props.componentCode && { label: props.filename || 'component.js', code: props.componentCode }
  ].filter(Boolean);
  if (!tabs.length) tabs = [{ label: 'Code', code: '// No code provided' }];

  const activeTab = signal.activeTabIndex(0);
  const expanded = signal.expanded(false);
  const copied = signal.copied(false);

  const active = Math.min(activeTab.value, tabs.length - 1);
  const raw = tabs[active].code.trimEnd();
  const lines = highlight(raw);
  const expandable = lines.length > 15;
  const isExpanded = expanded.value || !expandable;

  const copy = () => navigator.clipboard.writeText(raw).then(() => {
    copied.value = true;
    setTimeout(() => { copied.value = false; }, 2000);
  });

  return div(
    design({ position: 'relative', overflow: 'hidden', border: 'thin', radius: 'medium', surface: 'base' }),
    div(
      ROW, design({ justify: 'between', padInline: 'medium', divider: 'bottom' }),
      div(
        ROW, design({ gap: 'large' }),
        ...tabs.map((tab, idx) => button({
          key: `tab-${idx}`,
          type: 'button',
          'data-state': idx === active ? 'active' : 'inactive',
          ...design({
            tone: idx === active ? 'neutral' : 'muted',
            emphasis: 'ghost',
            font: 'mono',
            case: 'upper',
            text: 'small',
            tracking: 'wide',
            weight: idx === active ? 'bold' : 'regular',
            padBlock: 'small',
            motion: 'colors'
          }),
          onclick: () => {
            activeTab.value = idx;
            expanded.value = false;
          }
        }, tab.label))
      ),
      div(
        ROW, design({ gap: 'small' }),
        expandable ? Button({
          variant: 'ghost', size: 'sm', ...design({ tone: 'muted' }), ...SHOUT,
          onclick: () => { expanded.value = !expanded.value; }
        }, isExpanded ? 'Collapse' : 'Expand') : null,
        Button(design({ tone: 'muted' }), { variant: 'ghost', size: 'icon', 'aria-label': 'Copy code', onclick: copy },
          copied.value ? CHECK_ICON() : COPY_ICON())
      )
    ),
    div(
      design({ position: 'relative', overflow: 'hidden', maxHeight: isExpanded ? undefined : 'medium' }),
      pre(
        design({ font: 'mono', text: 'small', margin: 'none', pad: 'large', overflow: 'auto' }),
        lines.map((tokens, idx) => div(
          { key: idx }, ROW, design({ align: 'start', gap: 'large' }),
          span(
            // TODO(style): no gutter width; a narrow `style-width` step (2rem) would replace this.
            design({ tone: 'muted', interactive: 'static', textAlign: 'end', flex: 'none' }), { style: { width: '2rem' } },
            String(idx + 1)
          ),
          span(design({ wrap: 'pre' }),
            ...tokens.map((t, i) => span(design({ tone: t.tone }), { key: i }, t.value)))
        ))
      ),
      isExpanded ? null : div(
        {
          ...ROW,
          ...design({
            position: 'absolute',
            inset: 'bottom',
            width: 'full',
            justify: 'center',
            align: 'end',
            padBlock: 'large'
          }),
          // TODO(style): no fade surface or fixed height; a `style-surface="fade"` would replace this.
          style: { height: '120px', background: 'linear-gradient(to bottom, transparent, var(--bg) 90%)' }
        },
        Button({
          variant: 'outline', size: 'sm', ...design({ surface: 'raised' }), ...SHOUT,
          onclick: () => { expanded.value = true; }
        }, 'Show full code')
      )
    )
  );
});
