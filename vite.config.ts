import react from '@vitejs/plugin-react'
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

export default defineConfig({
  plugins: [react(), licencas()],
  // No `npm run dev`, prepara de uma vez as bibliotecas de todos os componentes. Descobrindo uma só ao abrir
  // a janela, o Vite recarrega a página no meio (acontecia no “Comparar com”).
  optimizeDeps: { entries: ['index.html', 'src/**/*.{ts,tsx}'] },
  css: {
    postcss: { plugins: [scopeRoot] },
    preprocessorOptions: { scss: { quietDeps: true } },
  },
})
