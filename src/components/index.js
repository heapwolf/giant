import { createRoot, component, signal, design } from '../../giant.js';
import { COMPONENTS, introspectComponent } from './registry.js';
import { Badge } from './badge/badge.js';
import { Documentation } from './docs.js';
import { CodeView } from './code/code.js';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs/tabs.js';

component.enableGlobals();

const EYEBROW = design({ weight: 'bold', case: 'upper', text: 'xsmall', tracking: 'wide' });
const CODE_CHIP = design({ font: 'mono', text: 'xsmall', surface: 'muted', radius: 'small', padBlock: 'xsmall', padInline: 'small' });
const STACK = (gap) => design({ layout: 'stack', gap });

const PageHeader = (title, lede) => div(
  STACK('small'),
  h2(design({ weight: 'bold', leading: 'tight', text: 'xxlarge', margin: 'none' }), title),
  p(design({ tone: 'muted', text: 'large', leading: 'normal', margin: 'none' }), lede)
);

const ApiRow = ({ name, type, defaultValue, isOptional, args, description, isMethod }) => div(
  STACK('small'), design({ padBlock: 'large', divider: 'bottom' }),
  div(
    design({ layout: 'cluster', gap: 'medium' }),
    span(design({ font: 'mono', weight: 'bold', text: 'small' }), name + (isMethod ? `(${args || ''})` : '')),
    type && code(CODE_CHIP, design({ tone: 'accent' }), type),
    defaultValue && span(design({ font: 'mono', text: 'xsmall', tone: 'muted' }), `Default: ${defaultValue}`),
    isOptional && !defaultValue && em(design({ text: 'xsmall', tone: 'muted' }), 'Optional')
  ),
  description && p(design({ tone: 'muted', margin: 'none', text: 'small' }), description)
);

const ApiList = (label, entries, isMethod) => entries && div(
  STACK('small'),
  span(EYEBROW, design({ tone: 'muted' }), label),
  div(design({ divider: 'top' }), ...entries.map(e => ApiRow({ ...e, isMethod })))
);

const MetaRow = (label, value) => {
  if (!value || value === 'N/A' || (Array.isArray(value) && !value.length)) return null;
  return div(
    design({ layout: 'row', justify: 'between', align: 'baseline', gap: 'large', padBlock: 'medium', divider: 'top' }),
    span(EYEBROW, design({ text: 'small', tone: 'muted', wrap: 'nowrap' }), label),
    div(
      STACK('small'), design({ align: 'end', textAlign: 'end' }),
      ...(Array.isArray(value)
        ? value.map(v => code(CODE_CHIP, v))
        : [span(design({ font: 'mono', text: 'xsmall' }), value)])
    )
  );
};

const ComponentViewer = component.ComponentViewer(() => {
  const activeTab = signal.activeTab(COMPONENTS[0]?.id || 'Overview');
  const activeVariantIndex = signal.activeVariantIndex(0);
  const codeCache = signal.codeCache({});
  const demoState = signal.demoState({});

  // demos read and write `state.x`; writes go through the signal so the preview re-renders
  const stateProxy = new Proxy({}, {
    get: (_, prop) => demoState.value[prop],
    set: (_, prop, value) => {
      demoState.value = { ...demoState.value, [prop]: value };
      return true;
    }
  });

  const data = COMPONENTS.find(c => c.id === activeTab.value) || COMPONENTS[0];
  const variants = [data.render].flat();
  if (activeVariantIndex.value >= variants.length) activeVariantIndex.value = 0;
  data._activeVariantIndex = activeVariantIndex.value; // read by the registry's code formatter

  const cacheCode = (code) => { codeCache.value = { ...codeCache.value, [activeTab.value]: code }; };
  if (data.filepath && !codeCache.value[activeTab.value]) {
    cacheCode('// Fetching source code...');
    fetch(data.filepath)
      .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.text(); })
      .then(text => cacheCode(text.replace(/from\s+['"].*?\/([^/]+)\.js['"]/g, "from './$1.js'")))
      .catch(err => cacheCode(`// Error: ${err.message}`));
  }

  return main(
    design({ layout: 'row', align: 'start', gap: 'xxlarge' }),

    div(
      STACK('xsmall'), design({ position: 'sticky', inset: 'top', overflow: 'auto', wrap: 'nowrap', maxHeight: 'screen' }),
      ...COMPONENTS.map(item => {
        const isActive = activeTab.value === item.id;
        return a({
          href: `#${item.id}`,
          ...design({
            emphasis: isActive ? 'soft' : 'ghost',
            tone: isActive ? undefined : 'muted',
            weight: isActive ? 'bold' : undefined,
            case: 'upper', text: 'small', tracking: 'wide',
            radius: 'small', padBlock: 'xsmall', padInline: 'small'
          }),
          'aria-current': isActive ? 'page' : undefined,
          onclick: (e) => {
            e.preventDefault();
            activeTab.value = item.id;
            activeVariantIndex.value = 0;
          }
        }, item.id);
      })
    ),

    div(
      STACK('xxlarge'), design({ width: 'full', maxWidth: 'xxlarge' }),

      div(
        STACK('large'),
        PageHeader(data.title, data.description),
        variants.length > 1 ? div(
          design({ layout: 'cluster', gap: 'small' }),
          ...variants.map((fn, i) => Badge({
            variant: activeVariantIndex.value === i ? 'default' : 'secondary',
            ...design({ interactive: 'clickable' }),
            onclick: () => { activeVariantIndex.value = i; }
          }, fn.name || `Variant ${i + 1}`))
        ) : null,
        div(
          design({ layout: 'grid', gap: 'large' }),
          div(STACK('medium'), MetaRow('Imports', data.imports), MetaRow('State Mngmt', data.state)),
          div(STACK('medium'), MetaRow('Accessibility', data.a11y))
        )
      ),

      div(
        STACK('small'),
        span(EYEBROW, 'Preview'),
        div(
          {
            ...design({ layout: 'center', surface: 'raised', border: 'thin', radius: 'medium', pad: 'xxlarge' }),
            // TODO(style): no min-height attribute
            style: { minBlockSize: '350px' }
          },
          variants[activeVariantIndex.value](stateProxy)
        )
      ),

      div(
        STACK('small'),
        span(EYEBROW, 'Source Code'),
        CodeView({
          exampleCode: data.code,
          componentCode: codeCache.value[activeTab.value] || '// Loading component source...',
          filename: data.filepath ? data.filepath.split('/').pop() : 'component.js'
        })
      ),

      data.exports?.length > 0 && div(
        STACK('large'),
        h3({
          ...design({ case: 'upper', weight: 'bold', text: 'large', margin: 'none', padBlock: 'small' }),
          // TODO(style): style-divider is 1px at the tone's border alpha; no heavy (2px, full-ink) rule
          style: { borderBottom: '2px solid var(--fg)' }
        }, 'API Reference'),
        div(
          STACK('xxlarge'),
          ...data.exports.map(comp => {
            const { props, methods } = introspectComponent(comp);
            if (!props && !methods) return null;
            return div(
              STACK('large'),
              span(design({ weight: 'bold', case: 'upper' }), comp.name || comp.rawFn?.name || 'Component'),
              ApiList('Properties', props, false),
              ApiList('Methods', methods, true)
            );
          })
        )
      )
    )
  );
});

// Files shown on the "Use" tab, grouped by sub-tab: [label, url]
const SOURCES = {
  'Source': [['giant.js', '../../giant.js'], ['giant.css', '../../giant.css']],
  'SSR && SSG': [['Node.js (server.js)', './server.js'], ['Rust (lib.rs)', './../lib.rs']],
};

// Fetched once per page: the async component may render several times before the files arrive.
let sources;
const loadSources = () => sources ??= Promise.all(Object.values(SOURCES).flat().map(async ([label, url]) => {
  try {
    const code = await (await fetch(url)).text();
    // flatten '../../giant.js' style imports so server.js works when copy-pasted
    return [label, url.endsWith('server.js') ? code.replace(/(['"])(?:\.\.\/)+/g, '$1./') : code];
  } catch (e) {
    return [label, `// Error: ${e.message}`];
  }
})).then(Object.fromEntries);

export const SourceViewer = component(async function SourceViewer() {
  const activeTab = signal.activeTab('Source');
  const files = await loadSources();

  return div(
    STACK('large'), design({ margin: 'inline-auto', width: 'full', maxWidth: 'xxlarge' }),
    PageHeader('Source Files', 'Just copy and paste these files into your project. There are no packages to install.'),
    div(
      design({ layout: 'row', gap: 'small', padBlock: 'xsmall', divider: 'bottom' }),
      ...Object.keys(SOURCES).map(label => {
        const isActive = activeTab.value === label;
        return button({
          onclick: () => { activeTab.value = label; },
          ...design({
            emphasis: isActive ? 'soft' : 'ghost',
            tone: isActive ? undefined : 'muted',
            weight: 'medium', radius: 'small', padBlock: 'small', padInline: 'large'
          }),
          'aria-pressed': String(isActive)
        }, label);
      })
    ),
    CodeView({ tabs: SOURCES[activeTab.value].map(([label]) => ({ label, code: files[label] })) })
  );
});

// Parallax: the hero text shrinks and fades as the page scrolls over it.
// Frames only run while catching up to a scroll, so the page stays idle otherwise.
let parallaxStarted = false;
const startParallax = () => {
  parallaxStarted = true;
  let current = window.scrollY;
  let running = false;
  const frame = () => {
    const target = window.scrollY;
    current += (target - current) * 0.8;
    if (Math.abs(target - current) < 0.5) current = target;
    const hero = document.getElementById('hero-text-container');
    if (hero) {
      const progress = Math.min(current / 600, 1);
      hero.style.transform = `scale(${1 - progress * 0.06})`;
      hero.style.opacity = Math.max(1 - progress * 1.5, 0);
    }
    running = current !== target;
    if (running) requestAnimationFrame(frame);
  };
  window.addEventListener('scroll', () => { if (!running) { running = true; requestAnimationFrame(frame); } }, { passive: true });
};

export const ComponentsApp = component.ComponentsApp(() => {
  if (!parallaxStarted && !globalThis.isServer) startParallax();

  const trigger = (value, label) => TabsTrigger({ value }, label);

  return div(
    // clip (not hidden) so the sticky sidebar keeps working
    design({ font: 'sans', position: 'relative', overflow: 'clip' }),

    div(
      {
        ...design({
          position: 'fixed', inset: 'top', layer: 'base', width: 'full',
          layout: 'center', surface: 'base'
        }),
        // TODO(style): viewport-relative banner height has no attribute
        style: { blockSize: '32vw' }
      },
      div(
        { id: 'hero-text-container' }, STACK('medium'), design({ align: 'center' }),
        h1({
          ...design({
            weight: 'bold', tracking: 'tight', leading: 'tight', margin: 'none',
            interactive: 'static', textAlign: 'center'
          }),
          // TODO(style): no display/hero text size (style-text tops out at xxlarge = 2rem)
          style: { fontSize: '18vw' }
        }, 'GIANT.JS'),
        h2({
          ...design({ tone: 'muted', weight: 'regular', tracking: 'wide', margin: 'none' }),
          // TODO(style): viewport-relative text size has no attribute
          style: { fontSize: '1.5vw' }
        }, 'THE WEB DEVELOPMENT LIBRARY FOR MODERN ENTERPRISE TEAMS')
      )
    ),

    Tabs(
      { defaultValue: 'components' },
      div(
        {
          ...design({ position: 'relative', layer: 'raised' }), ...STACK('xxlarge'), ...design({
            surface: 'base',
            height: 'screen', padBlock: 'large', padInline: 'xlarge', divider: 'top'
          }),
          // TODO(style): no margin scale; the viewport-relative top margin reveals the fixed banner
          style: { margin: 'var(--space-xxlarge)', marginTop: '32vw' }
        },
        header(
          design({
            layout: 'row', case: 'upper', weight: 'bold',
            text: 'small', tracking: 'wide', padBlock: 'medium', divider: 'bottom'
          }),
          // equal-growing ends keep the tabs centred
          div(design({ flex: 'grow' }), 'GIANT UI'),
          TabsList(
            design({ gap: 'xxlarge', pad: 'none', surface: undefined }),
            trigger('components', 'COMPONENTS'),
            trigger('documentation', 'DOCUMENTATION'),
            trigger('source', 'USE')
          ),
          div(design({ flex: 'grow', textAlign: 'end', tone: 'muted' }), 'V2.0.0')
        ),
        TabsContent({ value: 'components' }, ComponentViewer({ id: 'viewer' })),
        TabsContent({ value: 'documentation' }, Documentation({ id: 'docs' })),
        TabsContent({ value: 'source' }, SourceViewer({ id: 'source' }))
      )
    )
  );
});

if (globalThis.window) {
  createRoot(ComponentsApp);
}
