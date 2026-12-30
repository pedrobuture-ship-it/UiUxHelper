import { useState } from 'react'
import { RadioList, RadioListItem, type RadioListProps } from '@astryxdesign/core/RadioList'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, useStateImport } from '../kit'

const items = [
  ['normal', 'Normal', 'Até 7 dias úteis'],
  ['expressa', 'Expressa', 'Até 2 dias úteis'],
  ['retirada', 'Retirar na loja', 'Grátis'],
] as const

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('normal')
  return (
    <div className="ax-wide">
      <RadioList {...fieldProps(values)} value={value} onChange={setValue} orientation={values.orientation as RadioListProps['orientation']} size={values.size as 'sm' | 'md'}>
        {items.map(([id, label, description]) => (
          <RadioListItem key={id} value={id} label={label} description={values.details ? description : undefined} />
        ))}
      </RadioList>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Entrega'),
    choice('orientation', 'Direção', 'vertical', [['vertical', 'Em coluna'], ['horizontal', 'Em linha']]),
    choice('size', 'Tamanho', 'md', [['sm', 'P'], ['md', 'M']]),
    bool('details', 'Explicação em cada item', true, { prop: 'item.description' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>RadioList é a escolha de <b>uma entre poucas</b>, todas visíveis para comparar.</>}
      sections={[
        {
          title: 'Opção inicial',
          good: {
            caption: 'Já vem com a mais comum marcada.',
            node: (
              <RadioList label="Cobrança" value="m" onChange={() => {}}>
                <RadioListItem value="m" label="Mensal" />
                <RadioListItem value="a" label="Anual" />
              </RadioList>
            ),
          },
          bad: {
            caption: 'Sem marca, a pessoa pode seguir sem responder.',
            node: (
              <RadioList label="Cobrança" value="" onChange={() => {}}>
                <RadioListItem value="m" label="Mensal" />
                <RadioListItem value="a" label="Anual" />
              </RadioList>
            ),
          },
        },
      ]}
      tips={['De 2 a 7 opções; para listas longas, Selector.', 'Em linha, até 4.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['RadioList', 'RadioListItem'],
      extraImports: [useStateImport],
      setup: ["const [value, setValue] = useState('normal')", ''],
      body: jsx(
        'RadioList',
        [...fieldLines(v), line('value={value}'), line('onChange={setValue}'), str('orientation', v.orientation, 'vertical'), str('size', v.size, 'md'), flag('isClearable', false)],
        items.map(([id, label, description]) => line(`<RadioListItem value="${id}" label="${label}"${v.details ? ` description="${description}"` : ''} />`, 'details')),
      ),
    }),
  props: propTable<RadioListProps>()([
    ...fieldDocs,
    { name: 'children', type: 'ReactNode', default: '—', description: 'RadioListItem (value, label, description, startContent, endContent).' },
    { name: 'value', type: 'string | null', default: '—', description: "Valor escolhido; '' quando nenhum." },
    { name: 'onChange', type: '(value: string) => void', default: '—', description: 'Chamado ao escolher.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Direção.' },
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Tamanho dos círculos.' },
    { name: 'isClearable', type: 'boolean', default: 'false', description: 'Clicar no marcado desmarca.' },
  ]),
}

export default doc
