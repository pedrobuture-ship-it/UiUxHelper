import { ColorField } from '@react-spectrum/s2'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

type Props = ComponentProps<typeof ColorField>

const toProps = (v: Values) => ({
  ...fieldProps(v),
  channel: (v.channel || undefined) as 'hue' | undefined,
  colorSpace: (v.channel ? 'hsl' : undefined) as 'hsl' | undefined,
})

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Cor da capa'),
    choice('channel', 'O que se digita', '', [['', 'Hexadecimal'], ['hue', 'Matiz'], ['saturation', 'Saturação'], ['lightness', 'Luz']]),
  ],
  Preview: ({ values }) => <ColorField key={String(values.channel) + labelKey(values)} {...toProps(values)} defaultValue="#1473e6" />,
  Usage: () => (
    <Usage
      intro={
        <>
          ColorField recebe o <b>código de uma cor</b> em hexadecimal, ou o número de um canal.
        </>
      }
      sections={[
        {
          title: 'Junto com a amostra',
          good: { caption: 'Rótulo dizendo de que é a cor.', node: <ColorField label="Cor do texto" defaultValue="#222222" /> },
          bad: { caption: '"Cor" não diz o que vai mudar.', node: <ColorField label="Cor" defaultValue="#222222" /> },
        },
      ]}
      tips={['Aceite a digitação mesmo quando houver um seletor visual: é o caminho de quem já tem o código da marca.', 'Para os canais, use um campo para cada um.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ColorField'],
      body: jsx('ColorField', [
        ...fieldLines(v),
        str('channel', v.channel, ''),
        str('channel', v.channel ? 'hsl' : '', '', 'colorSpace'),
        line('defaultValue="#1473e6"'),
      ]),
    }),
  props: propTable<Props>()([
    ...fieldDocs,
    { name: 'value', type: 'string | Color | null', default: '—', description: 'Cor, quando controlado.' },
    { name: 'defaultValue', type: 'string | Color', default: '—', description: 'Cor inicial.' },
    { name: 'onChange', type: '(color: Color | null) => void', default: '—', description: 'Chamado quando o valor é confirmado.' },
    { name: 'channel', type: 'ColorChannel', default: '—', description: 'Edita um canal em vez do hexadecimal.' },
    { name: 'colorSpace', type: "'rgb' | 'hsl' | 'hsb'", default: 'o da cor', description: 'Espaço de cor do canal.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto quando vazio.' },
  ]),
}

export default doc
