import { Divider, type DividerProps, Heading } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): DividerProps => ({
  size: v.size as DividerProps['size'],
  orientation: v.orientation as DividerProps['orientation'],
  staticColor: (v.staticColor || undefined) as DividerProps['staticColor'],
})

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Espessura', 'M', [['S', 'Fina'], ['M', 'Média'], ['L', 'Grossa']]),
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Horizontal'], ['vertical', 'Vertical']]),
    choice('staticColor', 'Cor fixa', '', [['', 'Do tema'], ['white', 'Branca'], ['black', 'Preta']]),
  ],
  Preview: ({ values }) => {
    const vertical = values.orientation === 'vertical'
    const background = values.staticColor === 'white' ? '#1d3a6e' : values.staticColor === 'black' ? '#f2d9a0' : undefined
    const color = values.staticColor ? String(values.staticColor) : undefined
    return (
      <div style={{ display: 'flex', flexDirection: vertical ? 'row' : 'column', gap: 16, width: 320, maxWidth: '100%', height: vertical ? 40 : undefined, alignItems: 'stretch', background, color, padding: background ? 24 : 0, borderRadius: 12 }}>
        <span>Resumo</span>
        <Divider {...toProps(values)} />
        <span>Detalhes</span>
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={
        <>
          Divider <b>separa grupos</b> de conteúdo com uma linha.
        </>
      }
      sections={[
        {
          title: 'Sem exagero',
          good: {
            caption: 'Abaixo do título, separando o cabeçalho do resto.',
            node: (
              <div style={{ width: '100%' }}>
                <Heading styles={style({ font: 'title', marginY: 0 })}>Conta</Heading>
                <Divider size="S" />
                <p>Nome, e-mail e senha.</p>
              </div>
            ),
          },
          bad: {
            caption: 'Linha entre tudo não separa nada: o espaço bastava.',
            node: (
              <div style={{ width: '100%' }}>
                <p>Nome</p>
                <Divider />
                <p>E-mail</p>
                <Divider />
                <p>Senha</p>
                <Divider />
              </div>
            ),
          },
        },
      ]}
      tips={['Antes de uma linha, tente mais espaço.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Divider'],
      body: [line('<>'), line('  <span>Resumo</span>'), ...jsx('Divider', [str('size', v.size, 'M'), str('orientation', v.orientation, 'horizontal'), str('staticColor', v.staticColor, '')]).map((l) => ({ ...l, text: `  ${l.text}` })), line('  <span>Detalhes</span>'), line('</>')],
    }),
  props: propTable<DividerProps>()([
    { name: 'size', type: "'S' | 'M' | 'L'", default: "'M'", description: 'Espessura.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'staticColor', type: "'white' | 'black' | 'auto'", default: '—', description: 'Cor fixa para fundos coloridos.' },
  ]),
}

export default doc
