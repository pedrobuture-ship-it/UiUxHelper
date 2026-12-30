import react from '@vitejs/plugin-react'
import type { Plugin } from 'postcss'
import { fileURLToPath } from 'node:url'
import macros from 'unplugin-parcel-macros'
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

/**
 * O CSS do Astryx vale para a página toda (reset e tokens em :root), e o Theme dele repete o nome do tema no
 * <html>. Aqui tudo passa a valer só dentro do quadro .ax. As camadas (@layer) da biblioteca são mantidas.
 */
const scopeAstryx: Plugin = {
  postcssPlugin: 'escopo-astryx',
  Once(root) {
    const file = root.source?.input.file ?? ''
    if (!/@astryxdesign[\\/][\w-]+[\\/].*\.css$/.test(file)) return
    const reset = /reset\.css$/.test(file)
    // O @scope de cada tema nunca pode começar no <html>.
    root.walkAtRules('scope', (at) => {
      at.params = at.params.replace(/^\((\[data-astryx-theme="[\w-]+"\])\)/, '($1:where(:not(html)))')
    })
    root.walkRules((rule) => {
      for (let parent = rule.parent as { type?: string; name?: string; parent?: unknown } | undefined; parent; parent = parent.parent as typeof parent) {
        if (parent.type === 'atrule' && (parent.name === 'scope' || parent.name?.endsWith('keyframes'))) return
      }
      // Esquema de cores do documento: quem decide é o Theme do quadro.
      if (rule.selectors.every((s) => /^(:root|html|:where\(html)/.test(s)) && rule.nodes.every((n) => n.type !== 'decl' || n.prop === 'color-scheme')) {
        rule.remove()
        return
      }
      rule.selectors = rule.selectors.map((s) => {
        if (s === ':root') return '.ax'
        if (!reset) return s
        const page = s.replace(/^:where\((?:html|body)\)/, ':where(.ax)')
        return page === s ? `:where(.ax) ${s}` : page
      })
    })
  },
}

/**
 * O CSS dos componentes do Cloudscape usa classes próprias; só o global-styles (normalize e fonte) vale para a
 * página toda. Aqui os seletores dele passam a valer apenas dentro do quadro .cs, sem ganhar especificidade.
 */
const scopeCloudscape: Plugin = {
  postcssPlugin: 'escopo-cloudscape',
  Once(root) {
    const file = root.source?.input.file ?? ''
    // Os tokens são declarados no body, e vários apontam para outros: sem declará-los de novo no elemento que
    // recebe `.awsui-dark-mode` (o quadro e o que é levado para fora dele), ficariam com o valor claro.
    // `.cs-light` é o contrário: um trecho claro dentro do quadro escuro (página “Modos visuais”).
    if (/@cloudscape-design[\\/]components[\\/]internal[\\/]base-theme[\\/]/.test(file)) {
      root.walkRules((rule) => {
        if (rule.selector.trim() === 'body') rule.selector = 'body, :where(.cs, .cs-light, .awsui-dark-mode)'
      })
      return
    }
    if (!/@cloudscape-design[\\/]global-styles[\\/]index\.css$/.test(file)) return
    root.walkRules((rule) => {
      const parent = rule.parent as { type?: string; name?: string } | undefined
      if (parent?.type === 'atrule' && parent.name?.endsWith('keyframes')) return
      rule.selectors = rule.selectors.map((s) => {
        if (s.includes('.awsui-')) return s
        const rest = s.replace(/^(?:html|body)(?![\w-])/, '')
        return rest === s ? `:where(.cs) ${s}` : `:where(.cs)${rest}`
      })
    })
  },
}

/**
 * O CSS do PatternFly é global (reset em html/body, tokens em :root). Aqui ele passa a valer só dentro do quadro
 * .ptf, que também é quem leva a classe do tema escuro. Os fundos decorativos do tema “glass” (PF e Felt) ficam de fora.
 */
const scopePatternfly: Plugin = {
  postcssPlugin: 'escopo-patternfly',
  Once(root) {
    const file = root.source?.input.file ?? ''
    if (!/@patternfly[\\/](react-core[\\/]dist[\\/]styles|react-styles[\\/]css|patternfly)[\\/].*\.css$/.test(file)) return
    root.walkDecls((decl) => {
      if (/assets[\\/]images[\\/]/.test(decl.value)) decl.value = decl.value.replace(/url\((["'])[^"')]*assets[\\/]images[\\/][^"')]*\1\)/g, 'none')
    })
    root.walkRules((rule) => {
      const parent = rule.parent as { type?: string; name?: string } | undefined
      if (parent?.type === 'atrule' && parent.name?.endsWith('keyframes')) return
      rule.selectors = rule.selectors.flatMap((selector) => {
        const s = selector.replace(/:root(?![\w-])/g, '.ptf')
        if (s.includes('.ptf') || s.includes('.pf-')) return [s]
        // `:where(html, body, p, …)`: html e body viram o próprio quadro; o resto, o que está dentro dele.
        const list = /^:where\(([^()]*)\)$/.exec(s)?.[1].split(',').map((item) => item.trim())
        const inside = list?.filter((item) => item !== 'html' && item !== 'body')
        if (!list || inside!.length === list.length) return [`:where(.ptf) ${s}`]
        return [':where(.ptf)', ...(inside!.length ? [`:where(.ptf) :where(${inside!.join(', ')})`] : [])]
      })
    })
  },
}

/**
 * O CSS do TDesign usa classes próprias (.t-), mas declara os tokens em :root e algumas classes soltas. Aqui os
 * tokens passam a valer no quadro .tdf (que também leva o atributo theme-mode), e o resto só dentro dele.
 */
const scopeTdesign: Plugin = {
  postcssPlugin: 'escopo-tdesign',
  Once(root) {
    if (!/tdesign-react[\\/]es[\\/].*\.css$/.test(root.source?.input.file ?? '')) return
    root.walkRules((rule) => {
      const parent = rule.parent as { type?: string; name?: string } | undefined
      if (parent?.type === 'atrule' && parent.name?.endsWith('keyframes')) return
      rule.selectors = rule.selectors.map((s) => {
        if (s.startsWith(':root')) return s.replace(':root', '.tdf')
        return s.includes('.t-') ? s : `:where(.tdf) ${s}`
      })
    })
  },
}

/**
 * O Provider do React Spectrum baixa a Adobe Clean, fonte proprietária da Adobe, dos servidores dela. Este site não
 * tem licença para usá-la: o módulo que faz isso é trocado por um vazio (ver systems/spectrum/noAdobeFonts.ts).
 */
const noAdobeFonts = {
  name: 'sem-fontes-da-adobe',
  // Antes do resolvedor do Vite, que senão responderia primeiro.
  enforce: 'pre' as const,
  resolveId(source: string, importer?: string) {
    if (source === './Fonts.mjs' && /@react-spectrum[\\/]s2[\\/]dist[\\/]private[\\/]/.test(importer ?? '')) {
      return fileURLToPath(new URL('./src/systems/spectrum/noAdobeFonts.ts', import.meta.url))
    }
  },
}

/**
 * Dicas e menus do PatternFly vão para o body por padrão, e vários componentes (ClipboardCopy, Truncate, Label…)
 * não deixam escolher outro lugar. No body faltam os tokens do quadro .ptf: aqui o que iria para lá é montado
 * sobre a janela de onde partiu. Se o código do Popper mudar numa atualização, o build falha.
 */
const patternflyPortals = {
  name: 'patternfly-na-janela',
  transform(code: string, id: string) {
    if (!/@patternfly[\\/]react-core[\\/]dist[\\/]esm[\\/]helpers[\\/]Popper[\\/]Popper\.js$/.test(id)) return
    const from = 'ReactDOM.createPortal(getMenuWithPopper(), target)'
    if (!code.includes(from)) throw new Error('patternfly-na-janela: o Popper mudou; confira vite.config.ts')
    const to = 'ReactDOM.createPortal(getMenuWithPopper(), (target === document.body && refOrTrigger?.closest?.(".viewer")?.querySelector(".ptf-portal")) || target)'
    return { code: code.replace(from, to), map: null }
  },
}

export default defineConfig({
  // macros vem antes do react: gera em tempo de build o CSS de `style()` do React Spectrum.
  plugins: [macros.vite(), noAdobeFonts, patternflyPortals, react(), licencas()],
  // No `npm run dev`, prepara de uma vez as bibliotecas de todos os componentes. Descobrindo uma só ao abrir
  // a janela, o Vite recarrega a página no meio (acontecia no “Comparar com”).
  // Os mesmos desvios (fontes da Adobe e portais do PatternFly) valem para as dependências preparadas pelo servidor de desenvolvimento. A macro
  // `style` só existe em tempo de build: não é dependência do navegador, e sem excluí-la a varredura falha.
  optimizeDeps: {
    entries: ['index.html', 'src/**/*.{ts,tsx}'],
    exclude: ['@react-spectrum/s2/style'],
    rolldownOptions: { plugins: [noAdobeFonts, patternflyPortals] },
  },
  css: {
    postcss: { plugins: [scopeRoot, scopeGovbr, scopeAstryx, scopeCloudscape, scopePatternfly, scopeTdesign] },
    preprocessorOptions: { scss: { quietDeps: true } },
  },
})
