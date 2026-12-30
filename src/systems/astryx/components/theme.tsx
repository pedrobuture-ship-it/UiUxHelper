import '@astryxdesign/theme-butter/theme.css'
import '@astryxdesign/theme-butter/fonts.css'
import '@astryxdesign/theme-chocolate/theme.css'
import '@astryxdesign/theme-chocolate/fonts.css'
import '@astryxdesign/theme-matcha/theme.css'
import '@astryxdesign/theme-matcha/fonts.css'
import '@astryxdesign/theme-stone/theme.css'
import '@astryxdesign/theme-stone/fonts.css'
import '@astryxdesign/theme-gothic/theme.css'
import '@astryxdesign/theme-gothic/fonts.css'
import '@astryxdesign/theme-y2k/theme.css'
import '@astryxdesign/theme-y2k/fonts.css'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Heading } from '@astryxdesign/core/Heading'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Switch } from '@astryxdesign/core/Switch'
import { Text } from '@astryxdesign/core/Text'
import { Theme, useTheme } from '@astryxdesign/core/theme'
import { butterTheme } from '@astryxdesign/theme-butter/built'
import { chocolateTheme } from '@astryxdesign/theme-chocolate/built'
import { gothicTheme } from '@astryxdesign/theme-gothic/built'
import { matchaTheme } from '@astryxdesign/theme-matcha/built'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import { stoneTheme } from '@astryxdesign/theme-stone/built'
import { y2kTheme } from '@astryxdesign/theme-y2k/built'
import { useState, type ComponentProps } from 'react'
import { line, propTable, raw, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const themes = {
  neutral: neutralTheme,
  butter: butterTheme,
  chocolate: chocolateTheme,
  matcha: matchaTheme,
  stone: stoneTheme,
  gothic: gothicTheme,
  y2k: y2kTheme,
}
type Name = keyof typeof themes

function Demo({ values }: { values: Values }) {
  const name = values.theme as Name
  const { mode: frameMode } = useTheme()
  const [on, setOn] = useState(true)
  // O Gothic só existe no escuro.
  const mode = name === 'gothic' ? 'dark' : ((values.mode || frameMode) as 'light' | 'dark')
  return (
    <Theme theme={themes[name]} mode={mode}>
      <Card width="min(360px, 100%)">
        <VStack gap={3}>
          <HStack gap={2} vAlign="center">
            <Heading level={3}>Plano da equipe</Heading>
            <Badge label="Ativo" variant="success" />
          </HStack>
          <Text type="body" as="p">
            5 de 8 lugares usados. A cobrança renova no dia 10.
          </Text>
          <Switch label="Avisar antes de renovar" value={on} onChange={setOn} />
          <HStack gap={2}>
            <Button variant="primary" label="Adicionar pessoa" />
            <Button label="Ver faturas" />
          </HStack>
        </VStack>
      </Card>
    </Theme>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('theme', 'Tema', 'neutral', [['neutral', 'Neutral'], ['butter', 'Butter'], ['chocolate', 'Chocolate'], ['matcha', 'Matcha'], ['stone', 'Stone'], ['gothic', 'Gothic'], ['y2k', 'Y2K']]),
    choice('mode', 'Modo', '', [['', 'O do quadro'], ['light', 'Claro'], ['dark', 'Escuro']]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Theme aplica um <b>tema</b> a uma parte da árvore: os mesmos componentes mudam de cor, fonte, raio e movimento. O pacote tem sete temas prontos.</>}
      tips={[
        'Cada tema é um pacote npm, com o CSS (theme.css), as fontes (fonts.css) e o objeto do tema (./built).',
        'Para temas conhecidos de antemão, use o objeto compilado; defineTheme() em tempo de execução é para editores de tema e protótipos.',
        'O Gothic só tem versão escura: nele o controle de modo não muda nada.',
        'Temas podem ser aninhados: um trecho da tela pode ter outro.',
      ]}
    />
  ),
  code: (v) => {
    const name = String(v.theme)
    const object = `${name}Theme`
    return example({
      imports: ['Button', 'Theme'],
      extraImports: [
        line("import '@astryxdesign/core/reset.css'"),
        line("import '@astryxdesign/core/astryx.css'"),
        raw('theme', true, `import '@astryxdesign/theme-${name}/theme.css'`),
        raw('theme', true, `import '@astryxdesign/theme-${name}/fonts.css'`),
        raw('theme', true, `import { ${object} } from '@astryxdesign/theme-${name}/built'`),
      ],
      body: [
        line('<Theme'),
        raw('theme', true, `  theme={${object}}`),
        ...[str('mode', v.mode, '')].flatMap((a) => (a ? [{ ...a, text: `  ${a.text}` }] : [])),
        line('>'),
        line('  <Button variant="primary" label="Adicionar pessoa" />'),
        line('</Theme>'),
      ].filter((l) => l !== false),
    })
  },
  props: propTable<ComponentProps<typeof Theme>>()([
    { name: 'theme', type: 'DefinedTheme', default: '—', description: 'O tema, de um pacote ou de defineTheme().' },
    { name: 'mode', type: "'light' | 'dark' | 'system'", default: "'system'", description: 'Claro, escuro ou o da página.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O que recebe o tema.' },
  ]),
}

export default doc
