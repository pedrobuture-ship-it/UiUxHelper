import type { ComponentProps } from 'react'
import { CodeBlock } from '@astryxdesign/core/CodeBlock'
import { SyntaxTheme } from '@astryxdesign/core/theme'
import {
  catppuccinLatte,
  catppuccinMocha,
  dracula,
  githubDark,
  githubLight,
  monokai,
  nord,
  oneDarkPro,
  oneLight,
  solarizedLight,
  tokyoNight,
  tokyoNightLight,
} from '@astryxdesign/core/theme/syntax'
import { line, propTable, raw } from '../../code'
import { select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const presets = {
  oneDarkPro,
  dracula,
  monokai,
  nord,
  tokyoNight,
  catppuccinMocha,
  githubDark,
  githubLight,
  solarizedLight,
  oneLight,
  catppuccinLatte,
  tokyoNightLight,
}
type Name = keyof typeof presets

const sample = `// Soma os pedidos pagos
export function total(orders: Order[]) {
  return orders
    .filter((o) => o.status === 'Pago')
    .reduce((sum, o) => sum + o.value, 0)
}`

const doc: ComponentDoc = {
  controls: [
    select('preset', 'Paleta', 'oneDarkPro', [
      ['oneDarkPro', 'One Dark Pro'],
      ['dracula', 'Dracula'],
      ['monokai', 'Monokai'],
      ['nord', 'Nord'],
      ['tokyoNight', 'Tokyo Night'],
      ['catppuccinMocha', 'Catppuccin Mocha'],
      ['githubDark', 'GitHub Dark'],
      ['githubLight', 'GitHub Light'],
      ['solarizedLight', 'Solarized Light'],
      ['oneLight', 'One Light'],
      ['catppuccinLatte', 'Catppuccin Latte'],
      ['tokyoNightLight', 'Tokyo Night Light'],
    ]),
  ],
  Preview: ({ values }) => (
    <div className="ax-wide">
      <SyntaxTheme theme={presets[values.preset as Name]}>
        <CodeBlock code={sample} language="typescript" />
      </SyntaxTheme>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>SyntaxTheme troca as <b>cores do código</b> em todos os blocos de uma região. Por padrão elas vêm do tema da interface.</>}
      tips={[
        'Para o site inteiro, defina o campo syntax no defineTheme().',
        'Use SyntaxTheme só quando um trecho pede outra aparência; num bloco só, a propriedade syntaxTheme do CodeBlock.',
        'Os presets são paletas derivadas de temas de editor conhecidos, cada um de seus autores, sob licença MIT.',
        'Confira o contraste da paleta sobre o fundo nos dois modos.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['CodeBlock', 'SyntaxTheme'],
      extraImports: [raw('preset', true, `import { ${v.preset} } from '@astryxdesign/core/theme/syntax'`)],
      body: [
        raw('preset', true, `<SyntaxTheme theme={${v.preset}}>`) || line(''),
        line('  <CodeBlock code={\'const total = 42\'} language="typescript" />'),
        line('</SyntaxTheme>'),
      ],
    }),
  props: propTable<ComponentProps<typeof SyntaxTheme>>()([
    { name: 'theme', type: 'SyntaxThemeDefinition', default: '—', description: 'Um preset ou o resultado de defineSyntaxTheme().' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Os blocos que recebem as cores.' },
  ]),
}

export default doc
