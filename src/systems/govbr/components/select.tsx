import { useState } from 'react'
import { BrSelect, type BrSelectProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, statusControls, statusDocs, statusProps } from '../kit'

const states = ['Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Distrito Federal', 'Espírito Santo', 'Goiás']
const options = states.map((s) => ({ label: s, value: s }))

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<string | string[] | null>(null)
  const multiple = values.type === 'multiple'
  return (
    <BrSelect<string | string[]>
      key={String(values.type)}
      id="gv-select"
      label={String(values.label)}
      placeholder={String(values.placeholder)}
      type={values.type as BrSelectProps['type']}
      options={options}
      value={multiple ? (Array.isArray(value) ? value : []) : Array.isArray(value) ? null : value}
      onChange={setValue}
      clearable={values.clearable as boolean}
      disabled={values.disabled as boolean}
      {...statusProps(values.status, values.feedbackText)}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Estado'),
    txt('placeholder', 'Texto de exemplo', 'Digite para procurar'),
    choice('type', 'Escolha', 'single', [
      ['single', 'Uma'],
      ['multiple', 'Várias'],
    ]),
    ...statusControls,
    bool('clearable', 'Botão de limpar'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 320, minHeight: 260, textAlign: 'left' }}>
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Lista de seleção com <b>busca</b>: para escolher entre muitas opções sem ocupar a tela.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Muitos itens: a busca ajuda.', node: <BrSelect id="gv-sel-a" label="Unidade da federação" options={options} /> },
          bad: { caption: 'Duas opções cabem em Radio, visíveis de uma vez.', node: <BrSelect id="gv-sel-b" label="Possui veículo?" options={[{ label: 'Sim', value: 's' }, { label: 'Não', value: 'n' }]} /> },
        },
      ]}
      tips={['Ordene de forma previsível, em geral alfabética.', 'A versão múltipla traz "selecionar todos".', 'Em celulares, considere a lista nativa (Select Standard).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrSelect'],
      setup: [{ text: "const options = [{ label: 'Acre', value: 'AC' }, { label: 'Alagoas', value: 'AL' }]" }, { text: '' }],
      body: jsx('BrSelect', [
        str('label', v.label),
        !!v.placeholder && str('placeholder', v.placeholder),
        str('type', v.type, 'single'),
        { text: 'options={options}' },
        str('status', v.status, ''),
        !!v.feedbackText && str('feedbackText', v.feedbackText),
        flag('clearable', v.clearable),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<BrSelectProps>()([
    { name: 'options', type: '{ label, value }[]', default: '—', description: 'As opções.' },
    { name: 'type', type: "'single' | 'multiple'", default: "'single'", description: 'Uma ou várias escolhas.' },
    { name: 'value', type: 'string | number | array', default: '—', description: 'Valor escolhido.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado ao escolher.' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para limpar.' },
    { name: 'onSearchChange', type: '(texto) => void', default: '—', description: 'Para buscar no servidor.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Indica carregamento das opções.' },
    ...statusDocs,
  ]),
}

export default doc
