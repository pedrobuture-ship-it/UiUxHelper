import { AutoComplete, type AutoCompleteProps } from 'tdesign-react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

const OPTIONS = ['Relatório de vendas', 'Relatório de estoque', 'Reembolso de viagem', 'Reunião de equipe', 'Recibo de pagamento']

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-field">
    <AutoComplete
      defaultValue="Re"
      options={OPTIONS}
      placeholder="Comece a digitar"
      highlightKeyword={v.highlight as boolean}
      filterable={v.filterable as boolean}
      size={v.size as AutoCompleteProps['size']}
      status={v.status as Status}
      clearable={v.clearable as boolean}
      borderless={v.borderless as boolean}
      readonly={v.readonly as boolean}
      disabled={v.disabled as boolean}
      inputProps={{ name: 'assunto' }}
    />
  </div>
)

const doc: ComponentDoc = {
  controls: [
    bool('highlight', 'Destacar o trecho', true, { prop: 'highlightKeyword' }),
    bool('filterable', 'Filtrar ao digitar', true, { prop: 'filterable' }),
    sizeControl(),
    statusControl(),
    bool('clearable', 'Botão de limpar'),
    bool('borderless', 'Sem borda'),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>AutoComplete <b>sugere enquanto a pessoa digita</b>, mas o texto continua livre.</>}
      sections={[
        {
          title: 'Sugestão, não obrigação',
          good: { caption: 'Assunto livre, com atalhos para os mais usados.', node: <div className="td-field"><AutoComplete options={OPTIONS} placeholder="Assunto" /></div> },
          bad: { caption: 'Se só valem valores da lista, o certo é um Select com busca.', node: <div className="td-field"><AutoComplete options={['Paraná', 'Santa Catarina']} placeholder="Estado (obrigatório)" /></div> },
        },
      ]}
      tips={['Sugestões curtas e sem repetição são lidas de uma olhada.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AutoComplete'],
      setup: lines("const options = ['Relatório de vendas', 'Relatório de estoque', 'Reembolso de viagem']"),
      body: jsx('AutoComplete', [
        line('options={options}'),
        line('defaultValue="Re"'),
        line('placeholder="Comece a digitar"'),
        !v.highlight && line('highlightKeyword={false}', 'highlight'),
        !v.filterable && line('filterable={false}', 'filterable'),
        str('size', v.size, 'medium'),
        str('status', v.status, 'default'),
        flag('clearable', v.clearable),
        flag('borderless', v.borderless),
        flag('readonly', v.readonly),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<AutoCompleteProps>()([
    { name: 'options', type: 'Array<string | { text, label }>', default: '—', description: 'Sugestões.' },
    { name: 'value', type: 'string', default: "''", description: 'Texto (ou defaultValue).' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto de exemplo.' },
    { name: 'highlightKeyword', type: 'boolean', default: 'true', description: 'Realça o que foi digitado.' },
    { name: 'filterable', type: 'boolean', default: 'true', description: 'Filtra as sugestões.' },
    { name: 'filter', type: '(filterWords, option) => boolean', default: '—', description: 'Filtro próprio.' },
    sizeDoc,
    statusDoc,
    { name: 'clearable', type: 'boolean', default: '—', description: 'Botão para apagar.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    { name: 'readonly', type: 'boolean', default: '—', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Mudou o texto.' },
    { name: 'onSelect', type: '(value, context) => void', default: '—', description: 'Escolheu uma sugestão.' },
  ]),
}

export default doc
