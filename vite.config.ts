import react from '@vitejs/plugin-react'
import type { Plugin } from 'postcss'
import { defineConfig } from 'vite'
import { licencas } from './licencas'

/** No CSS com escopo (ver systems/carbon/carbon.scss), :root, html e body passam a ser o próprio contêiner. */
const scopeRoot = {
  postcssPlugin: 'escopo-raiz',
  Rule(rule: { selector: string; selectors: string[] }) {
    if (!rule.selector.includes(':where(.cb) ')) return
    const next = rule.selectors.map((s) => s.replace(/^(:where\(\.cb\)) (?::root|html|body)(?![\w-])/, '$1'))
    if (next.join() !== rule.selectors.join()) rule.selectors = next
  },
}

const modifiers = /(\.(dark-mode|inverted|is-inverted)(?![\w-])|\[(dark-mode|inverted)\])/g
const inverted = new RegExp(modifiers.source)

/** Superfícies que o GOV.BR mantém claras mesmo em fundo escuro: nada dentro delas é invertido. */
const outsideLight = ':where(:not(.br-modal *, .br-cookiebar *, .br-header *, .br-message *, .br-select .br-list, .br-select .br-list *))'

/** O CSS do GOV.BR também é global (e não é Sass): aqui cada seletor ganha o prefixo .gv do quadro dele. */
const scopeGovbr: Plugin = {
  postcssPlugin: 'escopo-govbr',
  Once(root) {
    if (!/@govbr-ds[\\/](core[\\/]dist[\\/]core|react-components[\\/]dist[\\/]style)\.css/.test(root.source?.input.file ?? '')) return
    root.walkRules((rule) => {
      const parent = rule.parent as { type?: string; name?: string } | undefined
      if (parent?.type === 'atrule' && parent.name?.endsWith('keyframes')) return
      // O tema escuro é o do próprio GOV.BR: o que vale para `.br-x.inverted` passa a valer para todo `.br-x` de
      // um quadro escuro, sem precisar marcar cada componente. A especificidade fica igual à original.
      // O rodapé fica de fora: o padrão dele já é escuro, e `.inverted` é a versão clara.
      const dark = rule.selectors
        .filter((s) => inverted.test(s) && !s.includes('br-footer') && !/\([^)]*(dark-mode|inverted)/.test(s) && !s.split(/[\s>+~]+/).some((part) => part && !part.replace(modifiers, '')))
        .map((s) => `.gv-dark ${s.replace(modifiers, '').replace(/(::[\w-]+(\([^)]*\))?|:before|:after)*$/, (pseudo) => outsideLight + pseudo)}`)
      rule.selectors = [...new Set([...rule.selectors.map((s) => {
        const rest = s.replace(/^(?::root|html|body)(?![\w-])/, '')
        return rest === s ? `:where(.gv) ${s}` : `:where(.gv)${rest}`
      }), ...dark])]
    })
  },
}

export default defineConfig({
  plugins: [react(), licencas()],
  // No `npm run dev`, prepara de uma vez as bibliotecas de todos os componentes. Descobrindo uma só ao abrir
  // a janela, o Vite recarrega a página no meio (acontecia no “Comparar com”).
  optimizeDeps: { entries: ['index.html', 'src/**/*.{ts,tsx}'] },
  css: {
    postcss: { plugins: [scopeRoot, scopeGovbr] },
    preprocessorOptions: { scss: { quietDeps: true } },
  },
})
