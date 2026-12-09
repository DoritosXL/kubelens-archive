/* @ds-bundle: {"format":3,"namespace":"StarkDesignSystem_019e2b","components":[{"name":"ChalkDefs","sourcePath":"src/ChalkDefs.tsx"},{"name":"Badge","sourcePath":"src/components/Badge.tsx"},{"name":"Button","sourcePath":"src/components/Button.tsx"},{"name":"Card","sourcePath":"src/components/Card.tsx"},{"name":"Input","sourcePath":"src/components/Input.tsx"},{"name":"Logo","sourcePath":"src/components/Logo.tsx"},{"name":"Tabs","sourcePath":"src/components/Tabs.tsx"},{"name":"Default","sourcePath":"stories/Components/Badge.stories.tsx"},{"name":"Brand","sourcePath":"stories/Components/Badge.stories.tsx"},{"name":"Success","sourcePath":"stories/Components/Badge.stories.tsx"},{"name":"Warning","sourcePath":"stories/Components/Badge.stories.tsx"},{"name":"Danger","sourcePath":"stories/Components/Button.stories.tsx"},{"name":"Variants","sourcePath":"stories/Components/Button.stories.tsx"},{"name":"Primary","sourcePath":"stories/Components/Button.stories.tsx"},{"name":"Secondary","sourcePath":"stories/Components/Button.stories.tsx"},{"name":"Ghost","sourcePath":"stories/Components/Button.stories.tsx"},{"name":"Sizes","sourcePath":"stories/Components/Button.stories.tsx"},{"name":"Disabled","sourcePath":"stories/Components/Button.stories.tsx"},{"name":"Static","sourcePath":"stories/Components/Card.stories.tsx"},{"name":"Interactive","sourcePath":"stories/Components/Card.stories.tsx"},{"name":"Composed","sourcePath":"stories/Components/Card.stories.tsx"},{"name":"Basic","sourcePath":"stories/Components/Tabs.stories.tsx"},{"name":"Validated","sourcePath":"stories/Components/Input.stories.tsx"},{"name":"ProjectSettings","sourcePath":"stories/Patterns/ProjectSettings.stories.tsx"}],"sourceHashes":{".storybook/main.ts":"a0240045fd0b",".storybook/preview.tsx":"20124070d6a2","src/ChalkDefs.tsx":"4ad9762ea2b5","src/components/Badge.tsx":"e5099ad9869b","src/components/Button.tsx":"8f9698f830d4","src/components/Card.tsx":"c907f1348a2c","src/components/Input.tsx":"a3f234e4f165","src/components/Logo.tsx":"7d677bdef688","src/components/Tabs.tsx":"fa2de4d27ee0","src/index.ts":"90957013807d","stories/Components/Badge.stories.tsx":"f4d8156d813c","stories/Components/Button.stories.tsx":"6d11d02f5f21","stories/Components/Card.stories.tsx":"5d7f680f9a81","stories/Components/Input.stories.tsx":"1aa7cf005808","stories/Components/Tabs.stories.tsx":"4c7e6940bf6f","stories/Patterns/ProjectSettings.stories.tsx":"873717d557c8","ui_kits/storybook/Badge.jsx":"229ff1b8001d","ui_kits/storybook/Button.jsx":"c1931598e42b","ui_kits/storybook/Card.jsx":"7d64c9128249","ui_kits/storybook/ComponentStories.jsx":"d4427487617c","ui_kits/storybook/Input.jsx":"8562b07c3b96","ui_kits/storybook/Sidebar.jsx":"88fe7b9fc63b","ui_kits/storybook/Stories.jsx":"ea173148b410","ui_kits/storybook/Tabs.jsx":"6c34253a82a0","vite.config.ts":"cae5edc22412"},"inlinedExternals":[],"duplicateExports":[{"name":"meta","paths":["stories/Components/Badge.stories.tsx","stories/Components/Button.stories.tsx","stories/Components/Card.stories.tsx","stories/Components/Input.stories.tsx","stories/Components/Tabs.stories.tsx","stories/Patterns/ProjectSettings.stories.tsx"]},{"name":"Danger","paths":["stories/Components/Badge.stories.tsx","stories/Components/Button.stories.tsx"]},{"name":"Variants","paths":["stories/Components/Badge.stories.tsx","stories/Components/Button.stories.tsx"]},{"name":"Basic","paths":["stories/Components/Input.stories.tsx","stories/Components/Tabs.stories.tsx"]}],"unexposedExports":[{"name":"config","sourcePath":".storybook/main.ts"},{"name":"meta","sourcePath":"stories/Patterns/ProjectSettings.stories.tsx"},{"name":"preview","sourcePath":".storybook/preview.tsx"}]} */

(() => {

const __ds_ns = (window.StarkDesignSystem_019e2b = window.StarkDesignSystem_019e2b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// .storybook/main.ts
try { (() => {
const config = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-links', '@storybook/addon-essentials', '@storybook/addon-interactions'],
  framework: {
    name: '@storybook/react-vite',
    options: {}
  },
  docs: {},
  typescript: {
    reactDocgen: 'react-docgen-typescript'
  }
};
Object.assign(__ds_scope, { config });
})(); } catch (e) { __ds_ns.__errors.push({ path: ".storybook/main.ts", error: String((e && e.message) || e) }); }

// src/ChalkDefs.tsx
try { (() => {
/**
 * Renders the SVG <filter> defs that power Stark's chalky pencil borders.
 *
 * Mount once near the root of your app — without it, every `.stark-chalk`
 * border falls back to a plain solid stroke (the `filter: url(#stark-chalk)`
 * references resolve to nothing).
 *
 * ```tsx
 * import { ChalkDefs } from 'dstark';
 *
 * export default function App() {
 *   return (
 *     <>
 *       <ChalkDefs />
 *       // …your app
 *     </>
 *   );
 * }
 * ```
 */
function ChalkDefs() {
  return /*#__PURE__*/React.createElement("svg", {
    "aria-hidden": "true",
    width: 0,
    height: 0,
    style: {
      position: 'absolute',
      width: 0,
      height: 0
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("filter", {
    id: "stark-chalk-soft",
    x: "0%",
    y: "0%",
    width: "100%",
    height: "100%"
  }, /*#__PURE__*/React.createElement("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: "0.25",
    numOctaves: 2,
    seed: 3,
    result: "noise"
  }), /*#__PURE__*/React.createElement("feColorMatrix", {
    in: "noise",
    type: "matrix",
    values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3 0 0 0 -0.4",
    result: "mask"
  }), /*#__PURE__*/React.createElement("feComposite", {
    in: "SourceGraphic",
    in2: "mask",
    operator: "in"
  })), /*#__PURE__*/React.createElement("filter", {
    id: "stark-chalk",
    x: "0%",
    y: "0%",
    width: "100%",
    height: "100%"
  }, /*#__PURE__*/React.createElement("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: "0.22",
    numOctaves: 2,
    seed: 3,
    result: "noise"
  }), /*#__PURE__*/React.createElement("feColorMatrix", {
    in: "noise",
    type: "matrix",
    values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.5 0 0 0 -0.7",
    result: "mask"
  }), /*#__PURE__*/React.createElement("feComposite", {
    in: "SourceGraphic",
    in2: "mask",
    operator: "in"
  })), /*#__PURE__*/React.createElement("filter", {
    id: "stark-chalk-strong",
    x: "0%",
    y: "0%",
    width: "100%",
    height: "100%"
  }, /*#__PURE__*/React.createElement("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: "0.20",
    numOctaves: 2,
    seed: 3,
    result: "noise"
  }), /*#__PURE__*/React.createElement("feColorMatrix", {
    in: "noise",
    type: "matrix",
    values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  5 0 0 0 -1.6",
    result: "mask"
  }), /*#__PURE__*/React.createElement("feComposite", {
    in: "SourceGraphic",
    in2: "mask",
    operator: "in"
  }))));
}
Object.assign(__ds_scope, { ChalkDefs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "src/ChalkDefs.tsx", error: String((e && e.message) || e) }); }

// .storybook/preview.tsx
try { (() => {
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    backgrounds: {
      default: 'paper',
      values: [{
        name: 'paper',
        value: '#FAF7F1'
      }, {
        name: 'raised',
        value: '#FFFDF8'
      }, {
        name: 'sunken',
        value: '#F1ECE2'
      }, {
        name: 'ink',
        value: '#131317'
      }]
    },
    options: {
      storySort: {
        order: ['Welcome', 'Foundations', ['Colors', 'Typography', 'Spacing', 'Chalk border', 'Shadows'], 'Components', ['Button', 'Card', 'Input', 'Badge', 'Tabs'], 'Patterns']
      }
    }
  },
  decorators: [Story => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(__ds_scope.ChalkDefs, null), /*#__PURE__*/React.createElement(Story, null))]
};
Object.assign(__ds_scope, { preview });
})(); } catch (e) { __ds_ns.__errors.push({ path: ".storybook/preview.tsx", error: String((e && e.message) || e) }); }

// src/components/Badge.tsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stark Badge. Pill-shaped with a soft pencil border. Use for status,
 * counts, and short tags.
 */
const Badge = React.forwardRef(function Badge({
  variant = 'default',
  className,
  children,
  ...rest
}, ref) {
  const cls = ['stk-badge', variant !== 'default' && `stk-badge--${variant}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    ref: ref,
    className: cls
  }, rest), children);
});
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "src/components/Badge.tsx", error: String((e && e.message) || e) }); }

// src/components/Button.tsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stark Button. Solid fill, pencil border on top/sides, solid bottom edge
 * that meets the press-shadow line cleanly.
 *
 * ```tsx
 * <Button>Save changes</Button>
 * <Button variant="secondary">Cancel</Button>
 * <Button variant="ghost" iconOnly aria-label="More">⋯</Button>
 * ```
 */
const Button = React.forwardRef(function Button({
  variant = 'primary',
  size = 'md',
  iconOnly = false,
  className,
  children,
  ...rest
}, ref) {
  const cls = ['stk-btn', variant !== 'primary' && `stk-btn--${variant}`, size !== 'md' && `stk-btn--${size}`, iconOnly && 'stk-btn--icon', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    ref: ref,
    className: cls
  }, rest), children);
});
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "src/components/Button.tsx", error: String((e && e.message) || e) }); }

// src/components/Card.tsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stark Card. Paper-tone surface, pencil border on all sides, faint ambient
 * shadow. Pass `interactive` to make it clickable.
 */
const Card = React.forwardRef(function Card({
  title,
  meta,
  children,
  footer,
  interactive = false,
  className,
  ...rest
}, ref) {
  const cls = ['stk-card', interactive && 'stk-card--interactive', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    className: cls
  }, rest), meta && /*#__PURE__*/React.createElement("div", {
    className: "stk-card__meta"
  }, meta), title && /*#__PURE__*/React.createElement("h3", {
    className: "stk-card__title"
  }, title), children && /*#__PURE__*/React.createElement("div", {
    className: "stk-card__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-4)'
    }
  }, footer));
});
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "src/components/Card.tsx", error: String((e && e.message) || e) }); }

// src/components/Input.tsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stark Input. The input itself is solid; the chalky border lives on a
 * wrapping `<span class="stk-input-wrap">` because `<input>` can't take a
 * `::before` pseudo-element.
 */
const Input = React.forwardRef(function Input({
  label,
  hint,
  error,
  id,
  ...rest
}, ref) {
  const auto = React.useId();
  const inputId = id ?? auto;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      fontFamily: 'var(--font-sans)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--size-14)',
      fontWeight: 600,
      color: 'var(--fg-1)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "stk-input-wrap"
  }, /*#__PURE__*/React.createElement("input", _extends({
    ref: ref,
    id: inputId,
    className: "stk-input"
  }, rest))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--size-12)',
      color: error ? 'var(--danger)' : 'var(--fg-3)'
    }
  }, error ?? hint));
});
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "src/components/Input.tsx", error: String((e && e.message) || e) }); }

// src/components/Logo.tsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stark logo. The wordmark text and mark fill are solid; the chalk pencil
 * effect is reserved for the monogram's frame stroke only — never on type.
 */
function Logo({
  variant = 'wordmark',
  ink = '#131317',
  accent = '#1F6FEB',
  ...rest
}) {
  if (variant === 'mark') {
    return /*#__PURE__*/React.createElement("svg", _extends({
      viewBox: "0 0 80 80",
      width: "80",
      height: "80"
    }, rest), /*#__PURE__*/React.createElement("rect", {
      x: "6",
      y: "6",
      width: "68",
      height: "68",
      rx: "14",
      fill: "#FAF7F1"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "6",
      y: "6",
      width: "68",
      height: "68",
      rx: "14",
      fill: "none",
      stroke: ink,
      strokeWidth: "3",
      style: {
        filter: 'url(#stark-chalk)'
      }
    }), /*#__PURE__*/React.createElement("text", {
      x: "40",
      y: "56",
      textAnchor: "middle",
      fontFamily: "'Nunito', system-ui, sans-serif",
      fontWeight: "800",
      fontSize: "44",
      letterSpacing: "-2",
      fill: ink
    }, "S"), /*#__PURE__*/React.createElement("circle", {
      cx: "60",
      cy: "60",
      r: "4",
      fill: accent
    }));
  }
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 320 96",
    width: "320",
    height: "96"
  }, rest), /*#__PURE__*/React.createElement("text", {
    x: "16",
    y: "68",
    fontFamily: "'Nunito', system-ui, sans-serif",
    fontWeight: "800",
    fontSize: "64",
    letterSpacing: "-2",
    fill: ink
  }, "Stark"), /*#__PURE__*/React.createElement("circle", {
    cx: "240",
    cy: "60",
    r: "7",
    fill: accent
  }));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "src/components/Logo.tsx", error: String((e && e.message) || e) }); }

// src/components/Tabs.tsx
try { (() => {
/**
 * Stark Tabs — a segmented control. Selected tab sits in a small press-shadow
 * pocket inside the sunken-paper rail.
 */
function Tabs({
  options,
  value,
  onChange,
  className
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: ['stk-tabs', className].filter(Boolean).join(' '),
    role: "tablist"
  }, options.map(opt => {
    const key = typeof opt === 'string' ? opt : opt.value;
    const label = typeof opt === 'string' ? opt : opt.label;
    const selected = key === value;
    return /*#__PURE__*/React.createElement("button", {
      key: key,
      role: "tab",
      "aria-selected": selected,
      className: "stk-tabs__btn",
      onClick: () => onChange(key),
      type: "button"
    }, label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "src/components/Tabs.tsx", error: String((e && e.message) || e) }); }

// src/index.ts
try { (() => {

Object.assign(__ds_scope, { ChalkDefs: __ds_scope.ChalkDefs, Button: __ds_scope.Button, Card: __ds_scope.Card, Input: __ds_scope.Input, Badge: __ds_scope.Badge, Tabs: __ds_scope.Tabs, Logo: __ds_scope.Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "src/index.ts", error: String((e && e.message) || e) }); }

// stories/Components/Badge.stories.tsx
try { (() => {
const meta = {
  title: 'Components/Badge',
  component: __ds_scope.Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'brand', 'success', 'warning', 'danger']
    }
  },
  args: {
    children: 'Label'
  }
};
const Default = {};
const Brand = {
  args: {
    variant: 'brand',
    children: 'New'
  }
};
const Success = {
  args: {
    variant: 'success',
    children: 'Live'
  }
};
const Warning = {
  args: {
    variant: 'warning',
    children: 'Beta'
  }
};
const Danger = {
  args: {
    variant: 'danger',
    children: 'Deprecated'
  }
};
const Variants = {
  render: () => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, null, "Default"), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "brand"
  }, "New"), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "success"
  }, "Live"), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "warning"
  }, "Beta"), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "danger"
  }, "Deprecated"))
};
Object.assign(__ds_scope, { meta, Default, Brand, Success, Warning, Danger, Variants });
})(); } catch (e) { __ds_ns.__errors.push({ path: "stories/Components/Badge.stories.tsx", error: String((e && e.message) || e) }); }

// stories/Components/Button.stories.tsx
try { (() => {
const meta = {
  title: 'Components/Button',
  component: __ds_scope.Button,
  tags: ['autodocs'],
  args: {
    children: 'Press me'
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger']
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg']
    }
  }
};
const Primary = {};
const Secondary = {
  args: {
    variant: 'secondary'
  }
};
const Ghost = {
  args: {
    variant: 'ghost'
  }
};
const Danger = {
  args: {
    variant: 'danger',
    children: 'Delete'
  }
};
const Variants = {
  render: () => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, null, "Primary"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary"
  }, "Secondary"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost"
  }, "Ghost"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "danger"
  }, "Delete"))
};
const Sizes = {
  render: () => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm"
  }, "Small"), /*#__PURE__*/React.createElement(__ds_scope.Button, null, "Default"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "lg"
  }, "Large"))
};
const Disabled = {
  render: () => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    disabled: true
  }, "Disabled primary"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    disabled: true
  }, "Disabled secondary"))
};
Object.assign(__ds_scope, { meta, Primary, Secondary, Ghost, Danger, Variants, Sizes, Disabled });
})(); } catch (e) { __ds_ns.__errors.push({ path: "stories/Components/Button.stories.tsx", error: String((e && e.message) || e) }); }

// stories/Components/Card.stories.tsx
try { (() => {
const meta = {
  title: 'Components/Card',
  component: __ds_scope.Card,
  tags: ['autodocs']
};
const Static = {
  args: {
    meta: 'Static',
    title: 'A quiet card.',
    children: 'Just paper, a dark edge, and a faint shadow. No interaction promised, none implied.'
  },
  render: args => /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 360
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Card, args))
};
const Interactive = {
  args: {
    interactive: true,
    meta: 'Interactive · hover me',
    title: 'A clickable card.',
    children: 'Lifts on hover, sinks into the shadow on press.'
  },
  render: args => /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 360
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Card, args))
};
const Composed = {
  render: () => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20,
      maxWidth: 720
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Card, {
    title: "A quiet card.",
    meta: "Static"
  }, "Just paper, a dark edge, and a faint shadow."), /*#__PURE__*/React.createElement(__ds_scope.Card, {
    interactive: true,
    meta: "With footer",
    title: "With actions",
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
      size: "sm"
    }, "Save"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
      size: "sm",
      variant: "ghost"
    }, "Cancel"))
  }, "Cards can compose with buttons, badges, and other primitives.", ' ', /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "brand"
  }, "New")))
};
Object.assign(__ds_scope, { meta, Static, Interactive, Composed });
})(); } catch (e) { __ds_ns.__errors.push({ path: "stories/Components/Card.stories.tsx", error: String((e && e.message) || e) }); }

// stories/Components/Input.stories.tsx
try { (() => {
const {
  useState
} = React;
const meta = {
  title: 'Components/Input',
  component: __ds_scope.Input,
  tags: ['autodocs']
};
const Basic = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    hint: "We'll never share it."
  },
  render: args => /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 380
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Input, args))
};
const Validated = {
  render: () => {
    const Demo = () => {
      const [value, setValue] = useState('');
      const error = value && !value.includes('@') ? "That doesn't look right." : undefined;
      return /*#__PURE__*/React.createElement("div", {
        style: {
          maxWidth: 380
        }
      }, /*#__PURE__*/React.createElement(__ds_scope.Input, {
        label: "Email",
        placeholder: "you@example.com",
        value: value,
        onChange: e => setValue(e.target.value),
        error: error,
        hint: !error ? 'Try typing without an @' : undefined
      }));
    };
    return /*#__PURE__*/React.createElement(Demo, null);
  }
};
Object.assign(__ds_scope, { meta, Basic, Validated });
})(); } catch (e) { __ds_ns.__errors.push({ path: "stories/Components/Input.stories.tsx", error: String((e && e.message) || e) }); }

// stories/Components/Tabs.stories.tsx
try { (() => {
const {
  useState
} = React;
const meta = {
  title: 'Components/Tabs',
  component: __ds_scope.Tabs,
  tags: ['autodocs']
};
const Basic = {
  render: () => {
    const Demo = () => {
      const [tab, setTab] = useState('overview');
      return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Tabs, {
        value: tab,
        onChange: setTab,
        options: [{
          value: 'overview',
          label: 'Overview'
        }, {
          value: 'activity',
          label: 'Activity'
        }, {
          value: 'settings',
          label: 'Settings'
        }]
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 20,
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          color: 'var(--fg-2)'
        }
      }, "Active tab: ", /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--fg-1)',
          fontWeight: 600
        }
      }, tab)));
    };
    return /*#__PURE__*/React.createElement(Demo, null);
  }
};
Object.assign(__ds_scope, { meta, Basic });
})(); } catch (e) { __ds_ns.__errors.push({ path: "stories/Components/Tabs.stories.tsx", error: String((e && e.message) || e) }); }

// stories/Patterns/ProjectSettings.stories.tsx
try { (() => {
const {
  useState
} = React;
const meta = {
  title: 'Patterns/Project settings'
};
const ProjectSettings = {
  render: () => {
    const Demo = () => {
      const [tab, setTab] = useState('details');
      return /*#__PURE__*/React.createElement("div", {
        style: {
          maxWidth: 720
        }
      }, /*#__PURE__*/React.createElement("div", {
        className: "stark-meta",
        style: {
          marginBottom: 12
        }
      }, "A realistic page"), /*#__PURE__*/React.createElement("h2", {
        className: "stark-h2",
        style: {
          marginBottom: 8
        }
      }, "Project settings"), /*#__PURE__*/React.createElement("p", {
        className: "stark-body",
        style: {
          color: 'var(--fg-2)',
          marginBottom: 24,
          maxWidth: 540
        }
      }, "Components composed naturally on the warm-paper canvas."), /*#__PURE__*/React.createElement(__ds_scope.Tabs, {
        value: tab,
        onChange: setTab,
        options: [{
          value: 'details',
          label: 'Details'
        }, {
          value: 'members',
          label: 'Members'
        }, {
          value: 'billing',
          label: 'Billing'
        }, {
          value: 'danger',
          label: 'Danger zone'
        }]
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 24,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20
        }
      }, /*#__PURE__*/React.createElement(__ds_scope.Card, {
        meta: "General",
        title: "Project name"
      }, /*#__PURE__*/React.createElement(__ds_scope.Input, {
        placeholder: "acme-2025",
        defaultValue: "dstark"
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 16,
          display: 'flex',
          gap: 10
        }
      }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
        size: "sm"
      }, "Save changes"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
        size: "sm",
        variant: "ghost"
      }, "Cancel"))), /*#__PURE__*/React.createElement(__ds_scope.Card, {
        meta: "Status",
        title: "Visibility",
        footer: /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            flexWrap: 'wrap'
          }
        }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
          variant: "success"
        }, "Live"), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
          variant: "brand"
        }, "v0.1"), /*#__PURE__*/React.createElement(__ds_scope.Badge, null, "2 collaborators"))
      }, "This project is published and visible to everyone on your team.")));
    };
    return /*#__PURE__*/React.createElement(Demo, null);
  }
};
Object.assign(__ds_scope, { meta, ProjectSettings });
})(); } catch (e) { __ds_ns.__errors.push({ path: "stories/Patterns/ProjectSettings.stories.tsx", error: String((e && e.message) || e) }); }

// ui_kits/storybook/Badge.jsx
try { (() => {
// Stark UI Kit — Badge.jsx

function Badge({
  children,
  variant
}) {
  const cls = ['stk-badge', variant && `stk-badge--${variant}`].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", {
    className: cls
  }, children);
}
Object.assign(window, {
  Badge
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storybook/Badge.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storybook/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Stark UI Kit — Button.jsx
// Apply by class. The CSS lives in /components.css.
// Press effect = inset shadow + 2px translate (set in CSS).

function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconOnly = false,
  disabled = false,
  onClick,
  ...rest
}) {
  const cls = ['stk-btn', variant !== 'primary' && `stk-btn--${variant}`, size !== 'md' && `stk-btn--${size}`, iconOnly && 'stk-btn--icon'].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    disabled: disabled,
    onClick: onClick
  }, rest), children);
}
Object.assign(window, {
  Button
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storybook/Button.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storybook/Card.jsx
try { (() => {
// Stark UI Kit — Card.jsx

function Card({
  title,
  meta,
  children,
  interactive = false,
  footer,
  onClick,
  style
}) {
  const cls = ['stk-card', interactive && 'stk-card--interactive'].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: cls,
    onClick: onClick,
    style: style
  }, meta && /*#__PURE__*/React.createElement("div", {
    className: "stk-card__meta"
  }, meta), title && /*#__PURE__*/React.createElement("h3", {
    className: "stk-card__title"
  }, title), children && /*#__PURE__*/React.createElement("div", {
    className: "stk-card__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-4)'
    }
  }, footer));
}
Object.assign(window, {
  Card
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storybook/Card.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storybook/ComponentStories.jsx
try { (() => {
// Stark UI Kit — ComponentStories.jsx
// Stories for each Stark component, showing variants, states, sizes, and interactive demos.

function StoryFrame({
  title,
  children,
  code
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 32
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--fg-3)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-caps)',
      marginBottom: 12
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "stark-chalk",
    style: {
      background: 'var(--surface-canvas)',
      borderRadius: 'var(--radius-md)',
      '--stark-stroke-w': '1.5px',
      padding: 32,
      boxShadow: 'var(--shadow-card)'
    }
  }, children), code && /*#__PURE__*/React.createElement("pre", {
    style: {
      margin: '12px 0 0 0',
      padding: '14px 18px',
      background: 'var(--stark-ink-900)',
      color: 'var(--stark-ink-100)',
      borderRadius: 'var(--radius-sm)',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      lineHeight: 1.6,
      overflowX: 'auto'
    }
  }, code));
}

// =============================================================
// Button story
// =============================================================
function ButtonStory() {
  const [pressed, setPressed] = React.useState(0);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StoryFrame, {
    title: "Variants",
    code: `<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Delete</Button>`
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: () => setPressed(p => p + 1)
  }, "Press me"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "Secondary"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost"
  }, "Ghost"), /*#__PURE__*/React.createElement(Button, {
    variant: "danger"
  }, "Delete")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--fg-3)'
    }
  }, "Pressed: ", pressed, "\xD7 \u2014 try clicking and watching the underline shadow flip inset.")), /*#__PURE__*/React.createElement(StoryFrame, {
    title: "Sizes",
    code: `<Button size="sm">Small</Button>
<Button>Default</Button>
<Button size="lg">Large</Button>`
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Small"), /*#__PURE__*/React.createElement(Button, null, "Default"), /*#__PURE__*/React.createElement(Button, {
    size: "lg"
  }, "Large"))), /*#__PURE__*/React.createElement(StoryFrame, {
    title: "States \xB7 disabled",
    code: `<Button disabled>Disabled</Button>`
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Button, {
    disabled: true
  }, "Disabled primary"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    disabled: true
  }, "Disabled secondary"))), /*#__PURE__*/React.createElement(StoryFrame, {
    title: "With icons",
    code: `<Button>
  <i data-lucide="arrow-right"/> Continue
</Button>`
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, null, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check",
    style: {
      width: 16,
      height: 16
    }
  }), "Confirm"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "Continue", /*#__PURE__*/React.createElement("i", {
    "data-lucide": "arrow-right",
    style: {
      width: 16,
      height: 16
    }
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    iconOnly: true,
    "aria-label": "More"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "more-horizontal",
    style: {
      width: 18,
      height: 18
    }
  })))));
}

// =============================================================
// Card story
// =============================================================
function CardStory() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StoryFrame, {
    title: "Static",
    code: `<Card title="..." meta="...">body</Card>`
  }, /*#__PURE__*/React.createElement(Card, {
    title: "A quiet card.",
    meta: "Static"
  }, "Just paper, a dark edge, and a faint shadow. No interaction promised, none implied.")), /*#__PURE__*/React.createElement(StoryFrame, {
    title: "Interactive \xB7 hover and press",
    code: `<Card interactive title="..." meta="...">body</Card>`
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Card, {
    interactive: true,
    title: "A clickable card.",
    meta: "Interactive"
  }, "Lifts on hover, settles on press. Still no underline shadow \u2014 that's reserved for buttons."), /*#__PURE__*/React.createElement(Card, {
    interactive: true,
    title: "With actions",
    meta: "With footer",
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "sm"
    }, "Save"), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "ghost"
    }, "Cancel"))
  }, "Cards can compose with buttons, badges, and other primitives."))));
}

// =============================================================
// Input story
// =============================================================
function InputStory() {
  const [email, setEmail] = React.useState('');
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StoryFrame, {
    title: "Basic",
    code: `<Input label="Email" placeholder="you@example.com" />`
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 380,
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    placeholder: "you@example.com",
    value: email,
    onChange: e => setEmail(e.target.value),
    hint: "We'll never share it."
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Password",
    type: "password",
    placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Project name",
    placeholder: "acme",
    error: email && !email.includes('@') ? "That doesn't look right." : null
  }))));
}

// =============================================================
// Badge story
// =============================================================
function BadgeStory() {
  return /*#__PURE__*/React.createElement(StoryFrame, {
    title: "Variants",
    code: `<Badge>Default</Badge>
<Badge variant="brand">New</Badge>
<Badge variant="success">Live</Badge>`
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Badge, null, "Default"), /*#__PURE__*/React.createElement(Badge, {
    variant: "brand"
  }, "New"), /*#__PURE__*/React.createElement(Badge, {
    variant: "success"
  }, "Live"), /*#__PURE__*/React.createElement(Badge, {
    variant: "warning"
  }, "Beta"), /*#__PURE__*/React.createElement(Badge, {
    variant: "danger"
  }, "Deprecated")));
}

// =============================================================
// Tabs story
// =============================================================
function TabsStory() {
  const [tab, setTab] = React.useState('overview');
  return /*#__PURE__*/React.createElement(StoryFrame, {
    title: "Segmented control / tabs",
    code: `<Tabs value={tab} onChange={setTab} options={[...]}/>`
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: tab,
    onChange: setTab,
    options: [{
      value: 'overview',
      label: 'Overview'
    }, {
      value: 'activity',
      label: 'Activity'
    }, {
      value: 'settings',
      label: 'Settings'
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--fg-2)'
    }
  }, "Active tab: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--fg-1)',
      fontWeight: 600
    }
  }, tab)));
}

// =============================================================
// Composition demo — putting it all together
// =============================================================
function CompositionStory() {
  const [tab, setTab] = React.useState('details');
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "stark-meta",
    style: {
      marginBottom: 12
    }
  }, "A realistic page"), /*#__PURE__*/React.createElement("h2", {
    className: "stark-h2",
    style: {
      marginBottom: 8
    }
  }, "Project settings"), /*#__PURE__*/React.createElement("p", {
    className: "stark-body",
    style: {
      color: 'var(--fg-2)',
      marginBottom: 24,
      maxWidth: 540
    }
  }, "Components composed naturally on the warm-paper canvas. No new visual ideas \u2014 just the kit doing its job."), /*#__PURE__*/React.createElement(Tabs, {
    value: tab,
    onChange: setTab,
    options: [{
      value: 'details',
      label: 'Details'
    }, {
      value: 'members',
      label: 'Members'
    }, {
      value: 'billing',
      label: 'Billing'
    }, {
      value: 'danger',
      label: 'Danger zone'
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Card, {
    meta: "General",
    title: "Project name"
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "acme-2025",
    defaultValue: "stark-design-system"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Save changes"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "ghost"
  }, "Cancel"))), /*#__PURE__*/React.createElement(Card, {
    meta: "Status",
    title: "Visibility",
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      variant: "success"
    }, "Live"), /*#__PURE__*/React.createElement(Badge, {
      variant: "brand"
    }, "v0.1"), /*#__PURE__*/React.createElement(Badge, null, "2 collaborators"))
  }, "This project is published and visible to everyone on your team.")));
}
Object.assign(window, {
  ButtonStory,
  CardStory,
  InputStory,
  BadgeStory,
  TabsStory,
  CompositionStory
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storybook/ComponentStories.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storybook/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Stark UI Kit — Input.jsx

function Input({
  label,
  hint,
  error,
  ...rest
}) {
  const id = React.useId();
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      fontFamily: 'var(--font-sans)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--size-14)',
      fontWeight: 600,
      color: 'var(--fg-1)'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: id,
    className: "stk-input"
  }, rest)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--size-12)',
      color: error ? 'var(--danger)' : 'var(--fg-3)'
    }
  }, error || hint));
}
Object.assign(window, {
  Input
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storybook/Input.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storybook/Sidebar.jsx
try { (() => {
// Stark UI Kit — Sidebar.jsx
// The Storybook-style left-rail navigation.

function Sidebar({
  tree,
  current,
  onSelect
}) {
  return /*#__PURE__*/React.createElement("nav", {
    className: "sb-sidebar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sb-sidebar__brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-wordmark.svg",
    alt: "Stark",
    height: "28"
  }), /*#__PURE__*/React.createElement("span", {
    className: "sb-sidebar__version"
  }, "v0.1")), /*#__PURE__*/React.createElement("div", {
    className: "sb-sidebar__search"
  }, /*#__PURE__*/React.createElement("input", {
    className: "stk-input",
    placeholder: "Find a story\u2026",
    style: {
      fontSize: 'var(--size-14)',
      padding: '8px 12px'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "sb-sidebar__tree"
  }, tree.map(section => /*#__PURE__*/React.createElement("div", {
    key: section.title,
    className: "sb-sec"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sb-sec__title"
  }, section.title), /*#__PURE__*/React.createElement("ul", {
    className: "sb-sec__list"
  }, section.items.map(item => {
    const active = item.id === current;
    return /*#__PURE__*/React.createElement("li", {
      key: item.id
    }, /*#__PURE__*/React.createElement("button", {
      className: ['sb-item', active && 'sb-item--active'].filter(Boolean).join(' '),
      onClick: () => onSelect(item.id)
    }, /*#__PURE__*/React.createElement("span", {
      className: "sb-item__dot",
      "aria-hidden": "true"
    }), /*#__PURE__*/React.createElement("span", null, item.label)));
  }))))));
}
Object.assign(window, {
  Sidebar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storybook/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storybook/Stories.jsx
try { (() => {
// Stark UI Kit — Stories.jsx
// All story content for the Storybook. Each story is a React component.

// =============================================================
// Welcome
// =============================================================
function WelcomeStory() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 24,
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-wordmark.svg",
    alt: "Stark",
    height: "80"
  }), /*#__PURE__*/React.createElement("div", {
    className: "stark-meta",
    style: {
      paddingBottom: 12
    }
  }, "v0.1 \xB7 design system")), /*#__PURE__*/React.createElement("div", {
    className: "stark-lede",
    style: {
      maxWidth: 620,
      marginBottom: 32
    }
  }, "Chalky. Clean. Clicky. A generic UI system built around almost-solid borders, skeuomorphic press shadows, and an Apple-leaning palette dropped onto warm paper."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 20,
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Almost-solid borders",
    meta: "Foundation 01"
  }, "A subtle SVG turbulence filter ripples every dark border by ~1.6 px. Solid enough to read as deliberate, drawn enough to feel made by a person."), /*#__PURE__*/React.createElement(Card, {
    title: "Press, don't just hover",
    meta: "Foundation 02"
  }, "Buttons have a 2 px dark line under them. Hover deepens it, press flips it inset \u2014 the element visibly pushes into the page."), /*#__PURE__*/React.createElement(Card, {
    title: "Paper, not pixels",
    meta: "Foundation 03"
  }, "The canvas is warm cream. Cards raise, sunken surfaces drop. White is reserved for the rare moment something needs to feel sterile.")));
}

// =============================================================
// Colors
// =============================================================
function ColorsStory() {
  const Ramp = ({
    name,
    stops
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("h4", {
    className: "stark-h4",
    style: {
      marginBottom: 12,
      fontSize: 16
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(${stops.length}, 1fr)`,
      gap: 6
    }
  }, stops.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.name,
    className: "stark-chalk",
    style: {
      background: s.value,
      color: s.dark ? '#fff' : 'var(--fg-1)',
      borderRadius: 'var(--radius-sm)',
      '--stark-stroke-w': '1.5px',
      padding: '12px 10px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: 86
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 11px/1 var(--font-mono)'
    }
  }, s.name), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 10px/1 var(--font-mono)',
      opacity: 0.85
    }
  }, s.value)))));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Ramp, {
    name: "Ink \u2014 neutrals",
    stops: [{
      name: '50',
      value: '#F7F7F8'
    }, {
      name: '100',
      value: '#EEEEF1'
    }, {
      name: '200',
      value: '#DCDCE2'
    }, {
      name: '300',
      value: '#BFBFC8'
    }, {
      name: '400',
      value: '#95959F',
      dark: true
    }, {
      name: '500',
      value: '#6E6E78',
      dark: true
    }, {
      name: '600',
      value: '#4B4B53',
      dark: true
    }, {
      name: '700',
      value: '#34343A',
      dark: true
    }, {
      name: '800',
      value: '#1F1F23',
      dark: true
    }, {
      name: '900',
      value: '#131317',
      dark: true
    }]
  }), /*#__PURE__*/React.createElement(Ramp, {
    name: "Paper \u2014 surfaces",
    stops: [{
      name: 'raised',
      value: '#FFFDF8'
    }, {
      name: 'paper',
      value: '#FAF7F1'
    }, {
      name: 'sunken',
      value: '#F1ECE2'
    }, {
      name: 'deep',
      value: '#E8E2D4'
    }]
  }), /*#__PURE__*/React.createElement(Ramp, {
    name: "Brand \u2014 Stark Blue",
    stops: [{
      name: '50',
      value: '#EAF2FF'
    }, {
      name: '100',
      value: '#CCDFFF'
    }, {
      name: '300',
      value: '#6FA4FF'
    }, {
      name: '500',
      value: '#1F6FEB',
      dark: true
    }, {
      name: '600',
      value: '#1858C7',
      dark: true
    }, {
      name: '700',
      value: '#11448F',
      dark: true
    }]
  }), /*#__PURE__*/React.createElement(Ramp, {
    name: "Semantic",
    stops: [{
      name: 'danger',
      value: '#D7443E',
      dark: true
    }, {
      name: 'warning',
      value: '#E8893A',
      dark: true
    }, {
      name: 'success',
      value: '#2E9E64',
      dark: true
    }, {
      name: 'info',
      value: '#7D5BD6',
      dark: true
    }, {
      name: 'focus',
      value: '#F2D86A'
    }]
  }));
}

// =============================================================
// Typography
// =============================================================
function TypographyStory() {
  const Row = ({
    label,
    spec,
    children
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '120px 140px 1fr',
      alignItems: 'baseline',
      gap: 24,
      padding: '16px 0',
      borderTop: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stark-meta"
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 11px/1 var(--font-mono)',
      color: 'var(--fg-3)'
    }
  }, spec), /*#__PURE__*/React.createElement("div", null, children));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "stark-display",
    style: {
      marginBottom: 8
    }
  }, "Stark."), /*#__PURE__*/React.createElement("div", {
    className: "stark-lede",
    style: {
      marginBottom: 32,
      maxWidth: 540
    }
  }, "Mona Sans for everything, Source Serif for the moments that ask for warmth."), /*#__PURE__*/React.createElement(Row, {
    label: "Display",
    spec: "Serif \xB7 72 \xB7 600"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stark-display",
    style: {
      fontSize: 56
    }
  }, "The chalky truth.")), /*#__PURE__*/React.createElement(Row, {
    label: "H1",
    spec: "Sans \xB7 48 \xB7 700"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stark-h1",
    style: {
      fontSize: 40
    }
  }, "Section heading")), /*#__PURE__*/React.createElement(Row, {
    label: "H2",
    spec: "Sans \xB7 36 \xB7 700"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stark-h2",
    style: {
      fontSize: 30
    }
  }, "Sub-section")), /*#__PURE__*/React.createElement(Row, {
    label: "H3",
    spec: "Sans \xB7 24 \xB7 600"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stark-h3"
  }, "Smaller heading")), /*#__PURE__*/React.createElement(Row, {
    label: "Lede",
    spec: "Serif italic \xB7 20 \xB7 400"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stark-lede"
  }, "Italic serif for the editorial moment.")), /*#__PURE__*/React.createElement(Row, {
    label: "Body",
    spec: "Sans \xB7 16 \xB7 400"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stark-body"
  }, "Body text rests at 16 / 1.65 for comfortable reading. The cap is around 70 characters; longer lines get hard to track.")), /*#__PURE__*/React.createElement(Row, {
    label: "Small",
    spec: "Sans \xB7 14 \xB7 400"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stark-body-sm"
  }, "Helper text, captions, secondary copy.")), /*#__PURE__*/React.createElement(Row, {
    label: "Meta",
    spec: "Sans \xB7 12 \xB7 500 caps"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stark-meta"
  }, "Eyebrows \xB7 tags \xB7 labels")), /*#__PURE__*/React.createElement(Row, {
    label: "Code",
    spec: "JetBrains Mono"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stark-code"
  }, "var(--brand)")));
}

// =============================================================
// Spacing & Radii
// =============================================================
function SpacingStory() {
  const spaces = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96];
  const radii = [{
    n: 'xs · 3',
    v: 3
  }, {
    n: 'sm · 6 · default',
    v: 6
  }, {
    n: 'md · 10 · cards',
    v: 10
  }, {
    n: 'lg · 16',
    v: 16
  }, {
    n: 'pill',
    v: 999
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "stark-h3",
    style: {
      marginBottom: 16
    }
  }, "Spacing scale"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 18,
      marginBottom: 48
    }
  }, spaces.map(s => /*#__PURE__*/React.createElement("div", {
    key: s,
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: s,
      height: s,
      background: 'var(--fg-1)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 11px/1 var(--font-sans)',
      color: 'var(--fg-1)'
    }
  }, s)))), /*#__PURE__*/React.createElement("h3", {
    className: "stark-h3",
    style: {
      marginBottom: 16
    }
  }, "Radii"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24
    }
  }, radii.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.n,
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stark-chalk",
    style: {
      width: 110,
      height: 70,
      background: 'var(--surface-raised)',
      borderRadius: r.v
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 11px/1 var(--font-mono)',
      color: 'var(--fg-2)'
    }
  }, r.n)))));
}

// =============================================================
// Shadows
// =============================================================
function ShadowsStory() {
  const items = [{
    label: 'Button · rest',
    shadow: 'var(--shadow-button)'
  }, {
    label: 'Button · hover',
    shadow: 'var(--shadow-button-hover)',
    y: -1
  }, {
    label: 'Button · press',
    shadow: 'var(--shadow-button-press)',
    y: 2
  }, {
    label: 'Card',
    shadow: 'var(--shadow-card)'
  }, {
    label: 'Card · hover',
    shadow: 'var(--shadow-card-hover)'
  }, {
    label: 'Focus ring',
    shadow: 'var(--shadow-button), var(--shadow-focus)'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 36,
      padding: '40px 0'
    }
  }, items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.label,
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stark-chalk",
    style: {
      width: 160,
      height: 84,
      background: 'var(--surface-raised)',
      borderRadius: 'var(--radius-md)',
      boxShadow: it.shadow,
      transform: it.y ? `translateY(${it.y}px)` : undefined
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 13px/1 var(--font-sans)',
      color: 'var(--fg-1)'
    }
  }, it.label))));
}
Object.assign(window, {
  WelcomeStory,
  ColorsStory,
  TypographyStory,
  SpacingStory,
  ShadowsStory
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storybook/Stories.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storybook/Tabs.jsx
try { (() => {
// Stark UI Kit — Tabs.jsx

function Tabs({
  options,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "stk-tabs",
    role: "tablist"
  }, options.map(opt => {
    const key = typeof opt === 'string' ? opt : opt.value;
    const label = typeof opt === 'string' ? opt : opt.label;
    const selected = key === value;
    return /*#__PURE__*/React.createElement("button", {
      key: key,
      role: "tab",
      "aria-selected": selected,
      className: "stk-tabs__btn",
      onClick: () => onChange?.(key)
    }, label);
  }));
}
Object.assign(window, {
  Tabs
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storybook/Tabs.jsx", error: String((e && e.message) || e) }); }

// vite.config.ts
try { (() => {
try {
  void defineConfig({
    plugins: [react(), dts({
      insertTypesEntry: true,
      include: ['src/**/*.ts', 'src/**/*.tsx'],
      exclude: ['**/*.stories.*', '**/*.test.*']
    })],
    build: {
      lib: {
        entry: resolve(__dirname, 'src/index.ts'),
        name: 'Dstark',
        fileName: format => `dstark.${format === 'es' ? 'js' : 'cjs'}`,
        formats: ['es', 'cjs']
      },
      cssCodeSplit: false,
      // one bundled stylesheet
      rollupOptions: {
        external: ['react', 'react-dom', 'react/jsx-runtime'],
        output: {
          globals: {
            react: 'React',
            'react-dom': 'ReactDOM'
          },
          assetFileNames: info => info.name === 'style.css' ? 'dstark.css' : info.name
        }
      },
      sourcemap: true
    }
  });
} catch {}
})(); } catch (e) { __ds_ns.__errors.push({ path: "vite.config.ts", error: String((e && e.message) || e) }); }

__ds_ns.ChalkDefs = __ds_scope.ChalkDefs;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Default = __ds_scope.Default;

__ds_ns.Brand = __ds_scope.Brand;

__ds_ns.Success = __ds_scope.Success;

__ds_ns.Warning = __ds_scope.Warning;

__ds_ns.Danger = __ds_scope.Danger;

__ds_ns.Variants = __ds_scope.Variants;

__ds_ns.Primary = __ds_scope.Primary;

__ds_ns.Secondary = __ds_scope.Secondary;

__ds_ns.Ghost = __ds_scope.Ghost;

__ds_ns.Sizes = __ds_scope.Sizes;

__ds_ns.Disabled = __ds_scope.Disabled;

__ds_ns.Static = __ds_scope.Static;

__ds_ns.Interactive = __ds_scope.Interactive;

__ds_ns.Composed = __ds_scope.Composed;

__ds_ns.Basic = __ds_scope.Basic;

__ds_ns.Validated = __ds_scope.Validated;

__ds_ns.ProjectSettings = __ds_scope.ProjectSettings;

})();
