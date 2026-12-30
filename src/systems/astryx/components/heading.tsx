import { Heading, type HeadingProps } from '@astryxdesign/core/Heading'
import { jsx, line, propTable, str, text } from '../../code'
import { choice, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('children', 'Título', 'Resumo do mês'),
    range('level', 'Nível', 2, [1, 6, 1]),
    choice('type', 'Escala de vitrine', '', [['', 'Do nível'], ['display-1', 'display-1'], ['display-2', 'display-2'], ['display-3', 'display-3']]),
    choice('color', 'Cor', 'primary', [['primary', 'Principal'], ['secondary', 'Apoio'], ['accent', 'Destaque']]),
  ],
  Preview: ({ values }) => (
    <Heading level={Number(values.level) as 2} type={(values.type || undefined) as HeadingProps['type']} color={values.color as HeadingProps['color']}>
      {String(values.children)}
    </Heading>
  ),
  Usage: () => (
    <Usage
      intro={<>Heading é o título de seção: sai como <b>h1 a h6 de verdade</b>, com o estilo do tema.</>}
      sections={[
        {
          title: 'Esquema sem saltos',
          good: { caption: 'Depois do nível 2 vem o 3.', node: <div><Heading level={4}>Conta</Heading><Heading level={5}>Senha</Heading></div> },
          bad: { caption: 'Pular níveis para "ficar menor" desorienta o leitor de tela.', node: <div><Heading level={3}>Conta</Heading><Heading level={6}>Senha</Heading></div> },
        },
      ]}
      tips={['Se o visual precisa diferir da estrutura, use accessibilityLevel.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Heading'],
      body: jsx('Heading', [line(`level={${v.level}}`, 'level'), str('type', v.type, ''), str('color', v.color, 'primary')], [text('children', v.children)]),
    }),
  props: propTable<HeadingProps>()([
    { name: 'level', type: '1…6', default: '—', description: 'Elemento e estilo.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O título.' },
    { name: 'type', type: "'display-1' | 'display-2' | 'display-3'", default: '—', description: 'Escala grande.' },
    { name: 'accessibilityLevel', type: '1…6', default: '—', description: 'Nível anunciado, se diferente.' },
    { name: 'color', type: "'primary' | 'secondary' | 'accent' | …", default: "'primary'", description: 'Cor.' },
    { name: 'maxLines', type: 'number', default: '0', description: 'Corta com reticências.' },
  ]),
}

export default doc
