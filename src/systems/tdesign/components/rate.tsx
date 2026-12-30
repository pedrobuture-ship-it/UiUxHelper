import { Rate, type RateProps } from 'tdesign-react'
import { HeartFilledIcon } from 'tdesign-icons-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, icons } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState(3)
  return (
    <Rate
      value={value}
      onChange={setValue}
      count={Number(v.count)}
      allowHalf={v.half as boolean}
      clearable={v.clearable as boolean}
      showText={v.text as boolean}
      size={v.big ? '32px' : '24px'}
      color={v.red ? 'var(--td-error-color)' : undefined}
      icon={v.heart ? <HeartFilledIcon /> : undefined}
      disabled={v.disabled as boolean}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    range('count', 'Quantas estrelas', 5, [3, 10, 1], { prop: 'count' }),
    bool('half', 'Meia estrela', false, { prop: 'allowHalf' }),
    bool('text', 'Texto ao lado', false, { prop: 'showText', hint: 'Os textos padrão cobrem 5 níveis.' }),
    bool('clearable', 'Clicar de novo limpa', false, { prop: 'clearable' }),
    bool('big', 'Maior', false, { prop: 'size' }),
    bool('red', 'Vermelho', false, { prop: 'color' }),
    bool('heart', 'Coração', false, { prop: 'icon' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Rate <b>dá ou mostra uma nota</b> numa escala de estrelas.</>}
      sections={[
        {
          title: 'Escala com sentido',
          good: { caption: 'Cinco níveis, cada um com um nome.', node: <Rate defaultValue={4} showText /> },
          bad: { caption: 'Quinze estrelas: ninguém distingue 11 de 12.', node: <Rate defaultValue={11} count={15} size="16px" /> },
        },
      ]}
      tips={['Diga o que está sendo avaliado.', 'Para nota média, só de leitura, mostre também o número.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Rate'],
      extraImports: [icons(!!v.heart && 'HeartFilledIcon')],
      body: jsx('Rate', [
        line('defaultValue={3}'),
        raw('count', Number(v.count) !== 5, `count={${v.count}}`),
        flag('half', v.half, 'allowHalf'),
        flag('text', v.text, 'showText'),
        flag('clearable', v.clearable),
        raw('big', v.big, 'size="32px"'),
        raw('red', v.red, 'color="var(--td-error-color)"'),
        raw('heart', v.heart, 'icon={<HeartFilledIcon />}'),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<RateProps>()([
    { name: 'value', type: 'number', default: '0', description: 'Nota (ou defaultValue).' },
    { name: 'count', type: 'number', default: '5', description: 'Tamanho da escala.' },
    { name: 'allowHalf', type: 'boolean', default: 'false', description: 'Meios pontos.' },
    { name: 'showText', type: 'boolean', default: 'false', description: 'Nome do nível ao lado.' },
    { name: 'texts', type: 'string[]', default: '[]', description: 'Nomes próprios dos níveis.' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Clicar na nota atual zera.' },
    { name: 'size', type: 'string', default: "'24px'", description: 'Tamanho do ícone.' },
    { name: 'gap', type: 'number', default: '4', description: 'Vão entre ícones.' },
    { name: 'color', type: 'string | [cheio, vazio]', default: "'#ED7B2F'", description: 'Cor.' },
    { name: 'icon', type: 'TElement', default: '—', description: 'Outro desenho.' },
    disabledDoc,
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Mudou a nota.' },
  ]),
}

export default doc
