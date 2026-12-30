import { useState } from 'react'
import { CheckboxList, CheckboxListItem, type CheckboxListProps } from '@astryxdesign/core/CheckboxList'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, useStateImport } from '../kit'

const items = [
  ['email', 'E-mail', 'Resumo diário'],
  ['sms', 'SMS', 'Só alertas urgentes'],
  ['push', 'Notificação no celular', 'Na hora'],
] as const

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<string[]>(['email'])
  return (
    <div className="ax-narrow">
      <CheckboxList {...fieldProps(values)} value={value} onChange={setValue} density={values.density as CheckboxListProps['density']} hasDividers={values.hasDividers as boolean}>
        {items.map(([id, label, description]) => (
          <CheckboxListItem key={id} value={id} label={label} description={values.details ? description : undefined} />
        ))}
      </CheckboxList>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Como avisar você'),
    choice('density', 'Densidade', 'balanced', [['compact', 'Compacta'], ['balanced', 'Média'], ['spacious', 'Folgada']]),
    bool('details', 'Explicação em cada item', true, { prop: 'item.description' }),
    bool('hasDividers', 'Divisórias'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>CheckboxList mostra <b>poucas opções à vista</b>, cada uma independente.</>}
      sections={[
        {
          title: 'Uma ou várias',
          good: {
            caption: 'Pode marcar mais de uma.',
            node: (
              <CheckboxList label="Formatos" value={['pdf']} onChange={() => {}}>
                <CheckboxListItem value="pdf" label="PDF" />
                <CheckboxListItem value="csv" label="CSV" />
              </CheckboxList>
            ),
          },
          bad: {
            caption: 'Se só vale uma, use RadioList.',
            node: (
              <CheckboxList label="Plano" value={['a', 'b']} onChange={() => {}}>
                <CheckboxListItem value="a" label="Mensal" />
                <CheckboxListItem value="b" label="Anual" />
              </CheckboxList>
            ),
          },
        },
      ]}
      tips={['De 3 a 7 opções; acima disso, MultiSelector.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CheckboxList', 'CheckboxListItem'],
      extraImports: [useStateImport],
      setup: ["const [value, setValue] = useState<string[]>(['email'])", ''],
      body: jsx(
        'CheckboxList',
        [...fieldLines(v), line('value={value}'), line('onChange={setValue}'), str('density', v.density, 'balanced'), flag('hasDividers', v.hasDividers)],
        items.map(([id, label, description]) => line(`<CheckboxListItem value="${id}" label="${label}"${v.details ? ` description="${description}"` : ''} />`, 'details')),
      ),
    }),
  props: propTable<CheckboxListProps>()([
    ...fieldDocs,
    { name: 'children', type: 'ReactNode', default: '—', description: 'CheckboxListItem (value, label, description, endContent).' },
    { name: 'value', type: 'string[]', default: '—', description: 'Valores marcados.' },
    { name: 'onChange', type: '(values: string[]) => void', default: '—', description: 'Chamado ao mudar.' },
    { name: 'density', type: "'compact' | 'balanced' | 'spacious'", default: "'balanced'", description: 'Espaçamento.' },
    { name: 'hasDividers', type: 'boolean', default: 'false', description: 'Linhas entre itens.' },
  ]),
}

export default doc
