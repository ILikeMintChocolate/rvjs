// Example pages embedded in the docs as iframes.
// `out` is the served path: https://rvjs.dev/example/<out>/
// `source` is the example module under src/example (default export = component).

const ex = (out, source, title, showConsole = false) => ({
  out,
  source,
  title,
  showConsole,
})

export default [
  // core-js
  ex('core-js/dom/component/ex1', 'core-js/dom/component/ex1.ts', 'component Ex1', true),
  ex('core-js/dom/element/ex1', 'core-js/dom/element/ex1.ts', 'element Ex1'),
  ex('core-js/dom/for/ex1', 'core-js/dom/for/ex1.ts', 'for Ex1'),
  ex('core-js/dom/root/ex1', 'core-js/dom/root/ex1.ts', 'root Ex1'),
  ex('core-js/dom/suspense/ex1', 'core-js/dom/suspense/ex1.ts', 'Suspense Ex1'),
  ex('core-js/dom/switch/ex1', 'core-js/dom/switch/ex1.ts', 'Switch Ex1'),
  ex('core-js/dom/textNode/ex1', 'core-js/dom/textNode/ex1.ts', 'textNode Ex1'),
  ex('core-js/dom/toggle/ex1', 'core-js/dom/toggle/ex1.ts', 'toggle Ex1'),
  ex('core-js/overview/guide/ex1', 'core-js/gettingStarted/ex1.ts', 'Getting-Started Ex1'),
  ex('core-js/overview/guide/ex2', 'core-js/gettingStarted/ex2.ts', 'Getting-Started Ex2'),
  ex('core-js/overview/guide/ex3', 'core-js/gettingStarted/ex3.ts', 'Getting-Started Ex3'),
  ex('core-js/overview/guide/ex4', 'core-js/gettingStarted/ex4.ts', 'Getting-Started Ex4', true),
  ex('core-js/overview/guide/ex5', 'core-js/gettingStarted/ex5.ts', 'Getting-Started Ex5'),
  ex('core-js/reactive/createContext/ex1', 'core-js/reactive/createContext/ex1.ts', 'createContext Ex1'),
  ex('core-js/reactive/dynamic/ex1', 'core-js/reactive/dynamic/ex1.ts', 'dynamic Ex1'),
  ex('core-js/reactive/onDestroy/ex1', 'core-js/reactive/onDestroy/ex1.ts', 'onDestroy Ex1', true),
  ex('core-js/reactive/onMount/ex1', 'core-js/reactive/onMount/ex1.ts', 'onMount Ex1', true),
  ex('core-js/reactive/prop/ex1', 'core-js/reactive/prop/ex1.ts', 'prop Ex1'),
  ex('core-js/reactive/useEffect/ex1', 'core-js/reactive/useEffect/ex1.ts', 'useEffect Ex1', true),
  ex('core-js/reactive/useElement/ex1', 'core-js/reactive/useElement/ex1.ts', 'useElement Ex1', true),
  ex('core-js/reactive/useGlobalState/ex1', 'core-js/reactive/useGlobalState/ex1.ts', 'useGlobalState Ex1'),
  ex('core-js/reactive/useRef/ex1', 'core-js/reactive/useRef/ex1.ts', 'useRef Ex1', true),
  ex('core-js/reactive/useState/ex1', 'core-js/reactive/useState/ex1.ts', 'useState Ex1'),
  ex('core-js/router/router/ex1', 'core-js/router/router/ex1.ts', 'Router Ex1'),
  ex('core-js/router/useOutlet/ex1', 'core-js/router/useOutlet/ex1.ts', 'useOutlet Ex1'),

  // is-js
  ex('is-js/overview/gettingStarted/ex1', 'is-js/gettingStarted/ex1.ts', 'gettingStarted Ex1', true),

  // ui-js
  ex('ui-js/content/colorChip/ex1', 'ui-js/content/ColorChip/ex1.ts', 'ColorChip Ex1'),
  ex('ui-js/content/icon/ex1', 'ui-js/content/Icon/ex1.ts', 'Icons Ex1'),
  ex('ui-js/content/iframe/ex1', 'ui-js/content/Iframe/ex1.ts', 'Iframe Ex1'),
  ex('ui-js/content/listItem/ex1', 'ui-js/content/ListItem/ex1.ts', 'ListItem Ex1'),
  ex('ui-js/content/orderedList/ex1', 'ui-js/content/OrderedList/ex1.ts', 'OrderedList Ex1'),
  ex('ui-js/content/unorderedList/ex1', 'ui-js/content/UnorderedList/ex1.ts', 'UnorderedList Ex1'),
  ex('ui-js/form/button/ex1', 'ui-js/form/button/ex1.ts', 'Button Kind Ex1'),
  ex('ui-js/form/button/ex2', 'ui-js/form/button/ex2.ts', 'Button Size Ex1'),
  ex('ui-js/form/textInput/ex1', 'ui-js/form/textInput/ex1.ts', 'TextInput Ex1'),
  ex('ui-js/overlay/spinner/ex1', 'ui-js/overlay/Spinner/ex1.ts', 'Spinner Ex1'),
  ex('ui-js/overlay/tooltip/ex1', 'ui-js/overlay/Tooltip/ex1.ts', 'Tooltip Ex1'),
  ex('ui-js/shell/header/ex1', 'ui-js/shell/header/ex1.ts', 'Header Ex1'),
  ex('ui-js/typography/highlight/ex1', 'ui-js/typography/Highlight/ex1.ts', 'Highlight Ex1'),
  ex('ui-js/typography/inlineCodeSnippet/ex1', 'ui-js/typography/InlineCodeSnippet/ex1.ts', 'InlineCodeSnippet Ex1'),
  ex('ui-js/typography/link/ex1', 'ui-js/typography/Link/ex1.ts', 'Link Ex1'),
  ex('ui-js/typography/linkCodeSnippet/ex1', 'ui-js/typography/LinkCodeSnippet/ex1.ts', 'LinkCodeSnippet Ex1'),
  ex('ui-js/typography/multiCodeSnippet/ex1', 'ui-js/typography/MultiCodeSnippet/ex1.ts', 'MultiCodeSnippet Ex1'),
  ex('ui-js/typography/singleCodeSnippet/ex1', 'ui-js/typography/SingleCodeSnippet/ex1.ts', 'SingleCodeSnippet Ex1'),
  ex('ui-js/typography/text/ex1', 'ui-js/typography/Text/ex1.ts', 'Text Ex1'),
]
