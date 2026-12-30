import { Cascader, type CascaderProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type FieldVariant, type Size, disabledDoc, example, fieldVariant, lines, sizeControl, sizeDoc, statusControl, statusDoc, variantDoc } from '../kit'

const options = [
  {
    value: 'pr',
    label: 'Paraná',
    children: [
      { value: 'cwb', label: 'Curitiba', children: [{ value: 'centro', label: 'Centro' }, { value: 'batel', label: 'Batel' }] },
      { value: 'lda', label: 'Londrina', children: [{ value: 'gleba', label: 'Gleba' }] },
    ],
  },
  {
    value: 'pe',
    label: 'Pernambuco',
    children: [{ value: 'rec', label: 'Recife', children: [{ value: 'boa-viagem', label: 'Boa Viagem' }] }],
  },
]

const doc: ComponentDoc = {
  controls: [
    choice('expandTrigger', 'Abre o nível com', 'click', [
      ['click', 'Clique'],
      ['hover', 'Mouse'],
    ]),
    bool('multiple', 'Várias escolhas', false),
    bool('changeOnSelect', 'Aceitar nível intermediário', false, { hint: 'O valor muda a cada nível, sem precisar chegar ao fim.' }),
    bool('showSearch', 'Busca'),
    sizeControl(),
    fieldVariant(),
    statusControl(),
    bool('allowClear', 'Botão de limpar', true),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => {
    const common = {
      className: 'an-field',
      'aria-label': 'Região',
      options,
      placeholder: 'Estado, cidade e bairro',
      expandTrigger: v.expandTrigger as 'click',
      changeOnSelect: v.changeOnSelect as boolean,
      showSearch: v.showSearch as boolean,
      size: v.size as Size,
      variant: v.variant as FieldVariant,
      status: (v.status || undefined) as CascaderProps['status'],
      allowClear: v.allowClear as boolean,
      disabled: v.disabled as boolean,
    }
    return v.multiple ? (
      <Cascader key="multiple" {...common} multiple defaultValue={[['pr', 'cwb', 'centro']]} />
    ) : (
      <Cascader key="single" {...common} defaultValue={['pr', 'cwb', 'centro']} />
    )
  },
  Usage: () => (
    <Usage
      intro={<>Escolha em <b>níveis encadeados</b>, como estado, cidade e bairro, tudo num único painel.</>}
      sections={[
        {
          title: 'Quando há hierarquia',
          good: { caption: 'Um campo resolve três escolhas dependentes.', node: <Cascader aria-label="Local" options={options} placeholder="Paraná / Curitiba / Centro" /> },
          bad: {
            caption: 'Para uma lista plana, o Select é mais direto.',
            node: <Cascader aria-label="Tamanho" options={[{ value: 'p', label: 'P' }, { value: 'm', label: 'M' }]} placeholder="Tamanho" />,
          },
        },
      ]}
      tips={['Com muitos níveis, ligue a busca.', 'loadData carrega os filhos sob demanda, mas não funciona junto com a busca.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Cascader'],
      setup: lines(
        'const options = [',
        "  { value: 'pr', label: 'Paraná', children: [{ value: 'cwb', label: 'Curitiba', children: [{ value: 'centro', label: 'Centro' }] }] },",
        ']',
        '',
      ),
      body: jsx('Cascader', [
        line('aria-label="Região"'),
        line('options={options}'),
        line('placeholder="Estado, cidade e bairro"'),
        line(v.multiple ? "defaultValue={[['pr', 'cwb', 'centro']]}" : "defaultValue={['pr', 'cwb', 'centro']}", 'multiple'),
        str('expandTrigger', v.expandTrigger, 'click'),
        flag('multiple', v.multiple),
        flag('changeOnSelect', v.changeOnSelect),
        flag('showSearch', v.showSearch),
        str('size', v.size, 'medium'),
        str('variant', v.variant, 'outlined'),
        str('status', v.status, ''),
        !v.allowClear && { key: 'allowClear', text: 'allowClear={false}' },
        flag('disabled', v.disabled),
        line('style={{ width: 280 }}'),
      ]),
    }),
  props: propTable<CascaderProps>()([
    { name: 'options', type: '{ value, label, children, disabled }[]', default: '—', description: 'A árvore de opções.' },
    { name: 'value', type: '(string | number)[]', default: '—', description: 'Caminho escolhido.' },
    { name: 'expandTrigger', type: "'click' | 'hover'", default: "'click'", description: 'Como abrir o próximo nível.' },
    { name: 'multiple', type: 'boolean', default: '—', description: 'Várias escolhas, com caixas.' },
    { name: 'changeOnSelect', type: 'boolean', default: 'false', description: 'Aceita parar num nível intermediário.' },
    { name: 'showSearch', type: 'boolean | objeto', default: 'false', description: 'Campo de busca.' },
    { name: 'displayRender', type: '(labels, selected) => ReactNode', default: "labels.join('/')", description: 'Como o valor aparece.' },
    { name: 'loadData', type: '(selected) => void', default: '—', description: 'Carga sob demanda.' },
    { name: 'allowClear', type: 'boolean', default: 'true', description: 'Botão de limpar.' },
    { name: 'onChange', type: '(value, selected) => void', default: '—', description: 'Terminou a escolha.' },
    sizeDoc,
    variantDoc,
    statusDoc,
    disabledDoc,
  ]),
}

export default doc
